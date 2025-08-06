# Email Verification System - Frontend

This project is a React-based frontend for an email verification system. It allows users to upload CSV files containing email addresses, verifies them through a Rust backend, and displays the results in a user-friendly interface.

## Features

- **CSV Upload**: Users can upload CSV files containing email addresses for verification.
- **Email Verification**: The system verifies emails for syntax, MX records, SMTP responses, and more.
- **Results Display**: Verification results are displayed in a table format, showing the status and reliability score of each email.
- **Download Results**: Users can download a cleaned CSV file of the verification results.
- **Dark Mode**: A toggle for switching between light and dark themes.

## Project Structure

```
frontend/
├── public/               # Static files
│   └── index.html       # Main HTML file
├── src/                  # Source files
│   ├── components/       # React components
│   ├── hooks/            # Custom hooks
│   ├── utils/            # Utility functions
│   ├── App.tsx           # Main application component
│   └── index.tsx         # Entry point for React application
├── package.json          # NPM configuration
├── vite.config.ts        # Vite configuration
└── Dockerfile            # Dockerfile for building the frontend
```

## Getting Started

### Prerequisites

- Node.js (latest LTS version)
- npm (comes with Node.js)
- Docker (for containerization)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd email-verification-system/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Running the Application

To start the development server, run:
```
npm run dev
```
This will start the application on `http://localhost:3000`.

### Building for Production

To create a production build, run:
```
npm run build
```
The build files will be generated in the `dist` directory.

### Docker

To build and run the frontend in a Docker container, use:
```
docker build -t email-verification-frontend .
docker run -p 3000:3000 email-verification-frontend
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.