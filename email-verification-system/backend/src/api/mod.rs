mod.rs

pub mod upload;
pub mod results;
pub mod download;

use actix_web::{web, HttpResponse, Responder};

pub async fn get_progress(job_id: web::Path<String>) -> impl Responder {
    use crate::verification::PROGRESS;
    let job_id = job_id.into_inner();
    let progress = PROGRESS.lock().await;
    if let Some((processed, total)) = progress.get(&job_id) {
        HttpResponse::Ok().json(serde_json::json!({
            "job_id": job_id,
            "progress": (*processed as f32 / *total as f32 * 100.0) as u32
        }))
    } else {
        HttpResponse::NotFound().finish()
    }
}

pub fn configure_routes(cfg: &mut web::ServiceConfig) {
    cfg.service(
        web::scope("/api")
            .service(web::resource("/upload").route(web::post().to(upload::upload_csv)))
            .service(web::resource("/results/{job_id}").route(web::get().to(results::get_results)))
            .service(web::resource("/download/{job_id}").route(web::get().to(download::download_results)))
            .service(web::resource("/progress/{job_id}").route(web::get().to(get_progress)))
    );
}