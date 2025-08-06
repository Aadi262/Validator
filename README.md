# Validator

Welcome to the Validator project!

## What is this?
Validator is a template project that helps you verify emails and manage jobs using a modern web interface and a Rust backend. It includes:
- A React frontend (with Vite)
- A Rust backend for email verification
- Shared models and utilities

## How to Run

### 1. Install dependencies
Open your terminal in the project folder and run:
```
npm install
```

### 2. Start the frontend
```
npm run dev
```
This will start the web app. You will see a local URL (like http://localhost:5173). Open it in your browser.

### 3. Start the backend
Go to the backend folder:
```
cd backend/email-verification-system/backend
```
Then run:
```
cargo run
```
This will start the backend server.

## How does it work?
- Upload a CSV file with emails in the web app.
- The backend checks each email for validity, disposable status, and more.
- You get results in the web app.

## Want to contribute?
We welcome all improvements! You can:
- Add new features
- Improve the UI
- Make the backend faster
- Write more tests
- Fix bugs

Just fork the repo, make your changes, and open a pull request. Please explain your changes clearly so others can learn from your work!

## Need help?
If you have any questions or ideas, open an issue or start a discussion. We want to make this project better together!

---

Thank you for checking out Validator! 🚀
