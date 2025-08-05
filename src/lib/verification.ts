import { EmailRecord, VerificationStats } from './types';

// Simulated email verification logic
export function simulateEmailVerification(email: string): EmailRecord {
  const normalizedEmail = email.toLowerCase().trim();
  
  // Simulate processing time
  const verificationTime = Math.random() * 2000 + 500;
  
  // Check syntax
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const syntaxValid = emailRegex.test(normalizedEmail);
  
  // Common disposable domains
  const disposableDomains = ['10minutemail.com', 'tempmail.org', 'guerrillamail.com', 'mailinator.com'];
  const isDisposable = disposableDomains.some(domain => normalizedEmail.includes(domain));
  
  // Common role-based prefixes
  const rolePrefixes = ['admin', 'info', 'support', 'contact', 'sales', 'help', 'noreply'];
  const isRoleBased = rolePrefixes.some(prefix => normalizedEmail.startsWith(prefix));
  
  // Simulate typo detection
  let typoSuggestion: string | undefined;
  if (normalizedEmail.includes('gmial.com')) {
    typoSuggestion = normalizedEmail.replace('gmial.com', 'gmail.com');
  } else if (normalizedEmail.includes('yahooo.com')) {
    typoSuggestion = normalizedEmail.replace('yahooo.com', 'yahoo.com');
  }
  
  // Simulate various checks
  const mxRecords = syntaxValid && Math.random() > 0.1;
  const smtpValid = mxRecords && Math.random() > 0.15;
  const catchAll = smtpValid && Math.random() > 0.8;
  
  // Determine status and score
  let status: EmailRecord['status'];
  let score: number;
  
  if (!syntaxValid) {
    status = 'invalid';
    score = 0;
  } else if (isDisposable) {
    status = 'disposable';
    score = 0.2;
  } else if (isRoleBased) {
    status = 'role-based';
    score = 0.4;
  } else if (catchAll) {
    status = 'catch-all';
    score = 0.6;
  } else if (!mxRecords || !smtpValid) {
    status = 'invalid';
    score = 0.1;
  } else if (Math.random() > 0.9) {
    status = 'risky';
    score = 0.5;
  } else {
    status = 'valid';
    score = 0.8 + Math.random() * 0.2;
  }
  
  return {
    email: normalizedEmail,
    status,
    score: Math.round(score * 100) / 100,
    syntax_valid: syntaxValid,
    mx_records: mxRecords,
    smtp_valid: smtpValid,
    catch_all: catchAll,
    disposable: isDisposable,
    role_based: isRoleBased,
    typo_suggestion: typoSuggestion,
    smtp_response: smtpValid ? '250 OK' : '550 User unknown',
    verification_time: Math.round(verificationTime)
  };
}

export function calculateStats(results: EmailRecord[]): VerificationStats {
  const total = results.length;
  const valid = results.filter(r => r.status === 'valid').length;
  const invalid = results.filter(r => r.status === 'invalid').length;
  const catch_all = results.filter(r => r.status === 'catch-all').length;
  const disposable = results.filter(r => r.status === 'disposable').length;
  const role_based = results.filter(r => r.status === 'role-based').length;
  const risky = results.filter(r => r.status === 'risky').length;
  const average_score = results.reduce((sum, r) => sum + r.score, 0) / total;
  const processing_time = results.reduce((sum, r) => sum + r.verification_time, 0);
  
  return {
    total,
    valid,
    invalid,
    catch_all,
    disposable,
    role_based,
    risky,
    average_score: Math.round(average_score * 100) / 100,
    processing_time: Math.round(processing_time)
  };
}

export function parseCSV(content: string): { emails: string[]; columns: string[] } {
  const lines = content.split('\n').filter(line => line.trim());
  if (lines.length === 0) return { emails: [], columns: [] };
  
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const emailColumnIndex = headers.findIndex(h => 
    h.includes('email') || h.includes('e-mail') || h.includes('mail')
  );
  
  if (emailColumnIndex === -1) {
    throw new Error('No email column found. Please ensure your CSV has a column containing "email".');
  }
  
  const emails = lines.slice(1)
    .map(line => {
      const columns = line.split(',');
      return columns[emailColumnIndex]?.trim();
    })
    .filter(email => email && email.includes('@'));
  
  return { emails, columns: headers };
}

export function generateCSV(results: EmailRecord[]): string {
  const headers = [
    'email',
    'status',
    'score',
    'syntax_valid',
    'mx_records',
    'smtp_valid',
    'catch_all',
    'disposable',
    'role_based',
    'typo_suggestion',
    'smtp_response',
    'verification_time'
  ];
  
  const csvContent = [
    headers.join(','),
    ...results.map(result => 
      headers.map(header => {
        const value = result[header as keyof EmailRecord];
        return typeof value === 'string' && value.includes(',') 
          ? `"${value}"` 
          : String(value || '');
      }).join(',')
    )
  ].join('\n');
  
  return csvContent;
}

export function downloadFile(content: string, filename: string, mimeType: string = 'text/csv') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}