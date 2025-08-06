# Shared Models for Email Verification System

This directory contains shared models used across the backend and frontend of the email verification system. The models define the structure of data exchanged between the client and server, ensuring consistency and type safety.

## Models

### EmailResult
- Represents the result of an email verification process.
- Contains fields such as email, status, SMTP response, and reliability score.

### APIResponse
- Defines the structure of API responses returned by the backend.
- Includes metadata about the request and the results of the email verification.

## Usage

These models are intended to be imported and used in both the backend and frontend applications to maintain a consistent data structure throughout the system.