mod role_based {
    use std::collections::HashSet;

    // Predefined list of role-based email prefixes
    const ROLE_BASED_PREFIXES: [&str; 6] = [
        "info",
        "support",
        "contact",
        "sales",
        "admin",
        "help",
    ];

    // Function to check if an email is role-based
    pub fn is_role_based(email: &str) -> bool {
        let domain_part = email.split('@').nth(1);
        if let Some(domain) = domain_part {
            let local_part = email.split('@').next().unwrap_or("");
            ROLE_BASED_PREFIXES.iter().any(|&prefix| local_part.starts_with(prefix))
        } else {
            false
        }
    }

    // Function to filter out role-based emails from a list
    pub fn filter_role_based(emails: Vec<&str>) -> Vec<&str> {
        emails.into_iter().filter(|&email| !is_role_based(email)).collect()
    }
}