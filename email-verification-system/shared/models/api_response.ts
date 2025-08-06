export interface EmailResult {
    email: string;
    status: 'valid' | 'invalid' | 'catch-all' | 'disposable' | 'role-based';
    smtpResponse: string;
    score: number;
}

export interface APIResponse {
    jobId: string;
    results: EmailResult[];
    message?: string;
}