mod scoring {
    use serde::{Serialize, Deserialize};

    #[derive(Debug, Serialize, Deserialize)]
    pub struct EmailScore {
        pub email: String,
        pub status: String,
        pub smtp_response: String,
        pub score: f32,
    }

    pub fn calculate_score(valid: bool, catch_all: bool, disposable: bool, role_based: bool) -> f32 {
        if disposable {
            return 0.0;
        }
        if role_based {
            return 0.2;
        }
        if catch_all {
            return 0.5;
        }
        if valid {
            return 0.9;
        }
        0.1 // Invalid emails
    }

    pub fn assign_scores(results: Vec<EmailScore>) -> Vec<EmailScore> {
        results.into_iter().map(|mut result| {
            result.score = calculate_score(
                result.status == "valid",
                result.status == "catch-all",
                result.status == "disposable",
                result.status == "role-based",
            );
            result
        }).collect()
    }
}