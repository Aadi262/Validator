mod.rs

use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use uuid::Uuid;

#[derive(Debug, Serialize, Deserialize)]
pub struct Job {
    pub id: Uuid,
    pub email_results: HashMap<String, EmailResult>,
    pub created_at: std::time::SystemTime,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct EmailResult {
    pub status: String,
    pub smtp_response: String,
    pub score: f32,
}