export interface EmailResult {
    email: string;
    status: 'valid' | 'invalid' | 'catch-all' | 'disposable' | 'role-based';
    smtpResponse: string;
    score: number;
}