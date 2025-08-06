use actix_web::{web, HttpResponse, Responder};
use std::fs::File;
use std::io::Write;
use std::path::Path;

use crate::models::job::Job;

pub async fn download_results(job_id: web::Path<String>) -> impl Responder {
    // Assuming we have a function to retrieve job results by job_id
    let job: Job = match get_job_results(&job_id).await {
        Ok(job) => job,
        Err(_) => return HttpResponse::NotFound().finish(),
    };

    let file_path = format!("/tmp/results/{}.csv", job_id);
    let mut file = match File::create(&file_path) {
        Ok(file) => file,
        Err(_) => return HttpResponse::InternalServerError().finish(),
    };

    // Write CSV header
    if let Err(_) = writeln!(file, "email,status,score,smtp_response") {
        return HttpResponse::InternalServerError().finish();
    }

    // Write each result to the CSV
    for result in job.results {
        if let Err(_) = writeln!(file, "{},{},{},{}", result.email, result.status, result.score, result.smtp_response) {
            return HttpResponse::InternalServerError().finish();
        }
    }

    // Return the file as a downloadable response
    HttpResponse::Ok()
        .content_type("text/csv")
        .header("Content-Disposition", format!("attachment; filename=\"{}.csv\"", job_id))
        .body(std::fs::read(file_path).unwrap_or_default())
}

// Placeholder function for retrieving job results
async fn get_job_results(job_id: &str) -> Result<Job, &'static str> {
    // Implement logic to retrieve job results based on job_id
    Err("Job not found")
}