# Email Verification System

This project is a full-stack email verification system built using Rust for the backend and React for the frontend. The system allows users to upload CSV files containing email addresses, verifies the emails concurrently, and provides results in a user-friendly interface with downloadable outputs.

## Project Structure

```
email-verification-system
├── backend
│   ├── src
│   │   ├── main.rs          # Entry point for the Rust backend application
│   │   ├── api              # API module for handling email verification requests
│   │   ├── verification      # Module for various email verification checks
│   │   ├── models           # Data models for the application
│   │   └── utils            # Utility functions, including rate limiting
│   ├── Cargo.toml           # Rust project configuration file
│   ├── Dockerfile            # Dockerfile for backend deployment
│   └── README.md            # Documentation for the backend service
├── frontend
│   ├── src
│   │   ├── App.tsx          # Main component for the React application
│   │   ├── components        # UI components for the application
│   │   ├── hooks            # Custom hooks for managing state and effects
│   │   └── utils            # Utility functions for the frontend
│   ├── public
│   │   └── index.html       # Main HTML file for the React application
│   ├── package.json         # npm configuration file for frontend
│   ├── vite.config.ts       # Vite configuration file
│   ├── Dockerfile           # Dockerfile for frontend deployment
│   └── README.md            # Documentation for the frontend service
├── shared
│   ├── models               # Shared data models between frontend and backend
│   └── README.md            # Documentation for the shared models
└── README.md                # Documentation for the entire project
```

## Features

### Backend
- **Email Verification**: Validates email syntax, checks MX records, performs SMTP pings, and filters disposable and role-based emails.
- **Concurrency**: Utilizes Tokio for concurrent email verification with a configurable thread pool.
- **Endpoints**:
  - `POST /upload`: Accepts a CSV file for email verification.
  - `GET /results/<job_id>`: Returns JSON results for a verification job.
  - `GET /download/<job_id>`: Downloads a CSV with verification results.
- **Scoring**: Assigns reliability scores to emails based on verification results.

### Frontend
- **User Interface**: Built with React and styled using Tailwind CSS.
- **CSV Upload**: Drag-and-drop or file picker for CSV uploads.
- **Results Display**: Shows verification results in a table format with options to download cleaned CSV.
- **Dark Mode**: Toggle for switching between light and dark themes.

## Getting Started

### Prerequisites
- Rust (latest stable version)
- Node.js and npm
- Docker (for deployment)

### Backend Setup
1. Navigate to the `backend` directory.
2. Run `cargo build` to build the Rust project.
3. Start the server with `cargo run`.

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Run `npm install` to install dependencies.
3. Start the development server with `npm run dev`.

### Docker Deployment
- Build and run the Docker containers for both backend and frontend as specified in their respective Dockerfiles.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.