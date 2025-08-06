use lettre::{SmtpClient, Transport, Message};
use std::net::SocketAddr;
use std::time::Duration;
use tokio::task;
use trust_dns_resolver::Resolver;
use trust_dns_resolver::config::ResolverConfig;
use trust_dns_resolver::config::ResolverOpts;

pub async fn smtp_ping(email: &str, smtp_server: &str) -> Result<(String, f64), String> {
    let recipient = format!("{}@{}", email, smtp_server);
    let message = Message::builder()
        .from("noreply@example.com".parse().unwrap())
        .to(recipient.parse().unwrap())
        .subject("Test")
        .body("This is a test email.")
        .unwrap();

    let mut client = SmtpClient::new_simple(smtp_server)
        .map_err(|e| format!("Failed to create SMTP client: {}", e))?;

    let result = client.send(message).map_err(|e| format!("SMTP error: {}", e))?;
    Ok((result.to_string(), 1.0)) // Placeholder for actual response handling
}

pub async fn verify_email(email: &str) -> Result<(String, f64), String> {
    let domain = email.split('@').nth(1).ok_or("Invalid email format")?;
    let resolver = Resolver::new(ResolverConfig::default(), ResolverOpts::default())
        .map_err(|e| format!("Failed to create DNS resolver: {}", e))?;

    let mx_records = resolver.mx_lookup(domain).await.map_err(|e| format!("MX lookup error: {}", e))?;
    let smtp_server = mx_records.iter().next().ok_or("No MX records found")?.exchange().to_string();

    smtp_ping(email, &smtp_server).await
}

pub async fn verify_emails_concurrently(emails: Vec<&str>) -> Vec<(String, f64)> {
    let mut tasks = vec![];

    for email in emails {
        let task = task::spawn(async move {
            verify_email(email).await.unwrap_or_else(|e| (email.to_string(), 0.0)) // Handle errors gracefully
        });
        tasks.push(task);
    }

    let results = futures::future::join_all(tasks).await;
    results.into_iter().map(|r| r.unwrap()).collect()
}