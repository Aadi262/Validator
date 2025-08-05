export interface EmailRecord {
  email: string;
  status: 'valid' | 'invalid' | 'catch-all' | 'disposable' | 'role-based' | 'risky';
  score: number;
  syntax_valid: boolean;
  mx_records: boolean;
  smtp_valid: boolean;
  catch_all: boolean;
  disposable: boolean;
  role_based: boolean;
  typo_suggestion?: string;
  smtp_response?: string;
  verification_time: number;
}

export interface VerificationStats {
  total: number;
  valid: number;
  invalid: number;
  catch_all: number;
  disposable: number;
  role_based: number;
  risky: number;
  average_score: number;
  processing_time: number;
}

export interface UploadedFile {
  name: string;
  size: number;
  emails: string[];
  columns: string[];
}

export type VerificationStatus = 'idle' | 'uploading' | 'processing' | 'completed' | 'error';

export interface ProcessingProgress {
  current: number;
  total: number;
  stage: string;
  estimated_remaining: number;
}