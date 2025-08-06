use actix_web::{dev::Service, HttpRequest, HttpResponse, Result};
use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

#[derive(Default)]
struct RateLimiter {
    requests: HashMap<String, Vec<Instant>>,
    limit: usize,
    window: Duration,
}

impl RateLimiter {
    fn new(limit: usize, window: Duration) -> Self {
        RateLimiter {
            requests: HashMap::new(),
            limit,
            window,
        }
    }

    fn is_allowed(&mut self, ip: &str) -> bool {
        let now = Instant::now();
        let timestamps = self.requests.entry(ip.to_string()).or_default();

        // Remove timestamps that are outside the time window
        timestamps.retain(|&timestamp| now.duration_since(timestamp) < self.window);

        if timestamps.len() < self.limit {
            timestamps.push(now);
            true
        } else {
            false
        }
    }
}

pub struct RateLimitMiddleware {
    limiter: Arc<Mutex<RateLimiter>>,
}

impl RateLimitMiddleware {
    pub fn new(limit: usize, window: Duration) -> Self {
        RateLimitMiddleware {
            limiter: Arc::new(Mutex::new(RateLimiter::new(limit, window))),
        }
    }

    pub async fn check_rate_limit(&self, req: HttpRequest) -> Result<HttpResponse> {
        let ip = req.connection_info().remote().unwrap_or("unknown");
        let mut limiter = self.limiter.lock().unwrap();

        if limiter.is_allowed(ip) {
            Ok(req.error_response(HttpResponse::Ok()))
        } else {
            Ok(req.error_response(HttpResponse::TooManyRequests()))
        }
    }
}