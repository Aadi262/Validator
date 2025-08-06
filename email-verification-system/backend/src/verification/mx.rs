use trust_dns_resolver::Resolver;
use trust_dns_resolver::config::*;
use std::net::IpAddr;

pub async fn lookup_mx_records(domain: &str) -> Result<Vec<String>, String> {
    let resolver = Resolver::new(ResolverConfig::default(), ResolverOpts::default())
        .map_err(|e| format!("Failed to create resolver: {}", e))?;

    let mx_records = resolver.mx_lookup(domain)
        .await
        .map_err(|e| format!("Failed to lookup MX records for {}: {}", domain, e))?;

    let mx_hosts = mx_records.iter()
        .filter_map(|mx| mx.exchange().to_utf8())
        .map(String::from)
        .collect();

    Ok(mx_hosts)
}

pub fn is_valid_mx_record(mx_record: &str) -> bool {
    match mx_record.parse::<IpAddr>() {
        Ok(_) => true,
        Err(_) => false,
    }
}