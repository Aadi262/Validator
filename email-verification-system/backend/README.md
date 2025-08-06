# Email Verification System Backend

This backend service is built using Rust and provides an API for verifying email addresses. It processes CSV uploads, verifies emails concurrently, and allows users to download the results.

## Project Structure

- `src/`: Contains the source code for the backend.
  - `main.rs`: Entry point of the application, sets up the Actix-web server and routes.
  - `api/`: Contains modules for handling API requests.
    - `upload.rs`: Implements the `/upload` endpoint for CSV uploads.
    - `results.rs`: Implements the `/results/<job_id>` endpoint for fetching verification results.
    - `download.rs`: Implements the `/download/<job_id>` endpoint for downloading results.
  - `verification/`: Contains modules for various email verification checks.
    - `syntax.rs`: Syntax validation for email addresses.
    - `mx.rs`: MX record lookups.
    - `smtp.rs`: SMTP pings to verify email addresses.
    - `disposable.rs`: Checks for disposable email domains.
    - `role_based.rs`: Filters out role-based emails.
    - `blacklist.rs`: Checks if emails are blacklisted.
    - `scoring.rs`: Assigns reliability scores to emails.
  - `models/`: Contains data models used in the application.
    - `job.rs`: Represents a verification job and its results.
  - `utils/`: Contains utility functions.
    - `rate_limit.rs`: Implements IP-based rate limiting.

## Features

- **Email Verification**: Validates email syntax, checks MX records, performs SMTP pings, and filters disposable and role-based emails.
- **Concurrency**: Utilizes Tokio for concurrent email verification, allowing up to 1000 SMTP pings per second.
- **Temporary Storage**: Stores verification results temporarily, expiring after 24 hours.
- **Rate Limiting**: Implements basic IP-based rate limiting to prevent abuse.

## Endpoints

- `POST /upload`: Accepts a CSV file with an email column, verifies emails, and returns a job ID.
- `GET /results/<job_id>`: Returns JSON results for a verification job.
- `GET /download/<job_id>`: Downloads a CSV file with verification results.

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   cd email-verification-system/backend
   ```

2. Build the project:
   ```
   cargo build
   ```

3. Run the server:
   ```
   cargo run
   ```

4. Access the API at `http://localhost:8000`.

## Deployment

This backend service is Docker-ready. To build the Docker image, run:
```
docker build -t email-verification-backend .
```

## License

This project is licensed under the MIT License. See the LICENSE file for details.