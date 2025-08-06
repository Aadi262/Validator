use actix_web::{web, HttpResponse, Responder};
use serde_json::json;
use std::collections::HashMap;
use std::sync::{Arc, Mutex};

use crate::models::job::Job;

pub struct AppState {
    jobs: Arc<Mutex<HashMap<String, Job>>>,
}

#[get("/results/{job_id}")]
async fn get_results(job_id: web::Path<String>, data: web::Data<AppState>) -> impl Responder {
    let jobs = data.jobs.lock().unwrap();
    if let Some(job) = jobs.get(&job_id.into_inner()) {
        HttpResponse::Ok().json(job)
    } else {
        HttpResponse::NotFound().json(json!({"error": "Job not found"}))
    }
}