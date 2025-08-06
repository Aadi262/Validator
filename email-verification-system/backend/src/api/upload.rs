use actix_web::{web, HttpResponse, Responder, Error};
use actix_multipart::Multipart;
use futures::{StreamExt, TryStreamExt};
use std::fs::File;
use std::io::Write;
use std::path::PathBuf;
use uuid::Uuid;
use tokio::task;
use csv::ReaderBuilder;
use std::collections::HashMap;

// Accepts multipart upload, saves file, and triggers verification
pub async fn upload_csv(mut payload: Multipart) -> Result<HttpResponse, Error> {
    let job_id = Uuid::new_v4().to_string();
    let file_path = format!("/tmp/results/{}.csv", job_id);
    let mut file = File::create(&file_path)?;

    // Save uploaded file
    while let Some(mut field) = payload.next().await {
        let mut field = field?;
        while let Some(chunk) = field.next().await {
            let data = chunk?;
            file.write_all(&data)?;
        }
    }

    // Spawn verification task
    let job_id_clone = job_id.clone();
    task::spawn(async move {
        use crate::verification::{syntax, mx, smtp, disposable, role_based, blacklist, scoring};
        use serde_json::json;
        use std::fs;
        use csv::ReaderBuilder;

        let mut rdr = ReaderBuilder::new().has_headers(true).from_path(&file_path).unwrap();
        let mut results = Vec::new();

        for result in rdr.records() {
            let record = result.unwrap();
            let email = record.get(0).unwrap().to_string();

            // Syntax check
            let valid = syntax::is_valid_email(&email);
            // MX check
            let mx_valid = mx::lookup_mx_records(email.split('@').nth(1).unwrap_or("")).await.is_ok();
            // SMTP check
            let smtp_result = smtp::verify_email(&email).await;
            let smtp_response = match smtp_result {
                Ok((resp, _score)) => resp,
                Err(e) => e,
            };
            // Disposable check
            let is_disposable = disposable::is_disposable(&email);
            // Role-based check
            let is_role = role_based::is_role_based(&email);
            // Blacklist check
            let is_blacklisted = blacklist::is_blacklisted(&email).await.unwrap_or(false);
            // Scoring
            let score = scoring::calculate_score(valid, false, is_disposable, is_role);

            let status = if !valid {
                "invalid"
            } else if is_blacklisted {
                "blacklisted"
            } else if is_disposable {
                "disposable"
            } else if is_role {
                "role-based"
            } else if mx_valid {
                "valid"
            } else {
                "unknown"
            };

            results.push(json!({
                "email": email,
                "status": status,
                "score": score,
                "smtp_response": smtp_response
            }));
        }

        let json_path = format!("/tmp/results/{}.json", job_id);
        fs::write(&json_path, serde_json::to_string(&results).unwrap()).unwrap();
    });

    Ok(HttpResponse::Ok().json(serde_json::json!({ "job_id": job_id_clone })))
}