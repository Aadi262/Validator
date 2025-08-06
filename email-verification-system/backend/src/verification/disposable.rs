mod disposable {
    use std::collections::HashSet;

    const DISPOSABLE_DOMAINS: [&str; 10] = [
        "mailinator.com",
        "tempmail.com",
        "10minutemail.com",
        "guerrillamail.com",
        "throwawaymail.com",
        "dispostable.com",
        "getnada.com",
        "yopmail.com",
        "temp-mail.org",
        "fakeinbox.com",
    ];

    pub fn is_disposable(email: &str) -> bool {
        if let Some(domain) = email.split('@').nth(1) {
            DISPOSABLE_DOMAINS.contains(&domain)
        } else {
            false
        }
    }
}