// This file contains functionality to query DNSBLs to check if an email is blacklisted.

use std::net::IpAddr;
use trust_dns_resolver::Resolver;
use trust_dns_resolver::config::ResolverConfig;
use trust_dns_resolver::config::ResolverOpts;

pub async fn is_blacklisted(email: &str) -> Result<bool, Box<dyn std::error::Error>> {
    let domain = email.split('@').last().ok_or("Invalid email format")?;
    let reversed_domain: Vec<&str> = domain.split('.').rev().collect();
    let blacklist_domains = vec![
        "zen.spamhaus.org",
        "bl.spamcop.net",
        "b.barracudacentral.org",
        // Add more DNSBLs as needed
    ];

    for blacklist in blacklist_domains {
        let query = format!("{}.{}", reversed_domain.join("."), blacklist);
        let resolver = Resolver::new(ResolverConfig::default(), ResolverOpts::default())?;
        let response = resolver.txt_lookup(&query).await;

        if response.is_ok() {
            return Ok(true); // Email is blacklisted
        }
    }

    Ok(false) // Email is not blacklisted
}