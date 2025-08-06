
use actix_web::{web, App, HttpServer, HttpResponse, Responder};
use actix_governor::{GovernorConfigBuilder, GovernorConfig};
use actix_multipart::Multipart;
use futures::{StreamExt, TryStreamExt};
use std::fs;
use std::io::Write;
use uuid::Uuid;
use chrono::{Utc, Duration};
use std::sync::Arc;
use tokio::sync::Mutex;

mod api;
mod models;
mod utils;
mod verification;

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    // Rate limiting config: 10 requests/minute per IP
    let governor_conf = GovernorConfigBuilder::default()
        .per_second(10.0 / 60.0)
        .burst_size(10)
        .finish()
        .unwrap();

    HttpServer::new(move || {
        App::new()
            .wrap(actix_governor::Governor::new(&governor_conf))
            .service(web::resource("/upload").route(web::post().to(api::upload_csv)))
            .service(web::resource("/results/{job_id}").route(web::get().to(api::get_results)))
            .service(web::resource("/download/{job_id}").route(web::get().to(api::download_csv)))
    })
    .bind(("0.0.0.0", 8080))?
    .run()
    .await
}