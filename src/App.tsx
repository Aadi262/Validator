import { useState, useEffect } from 'react';
import { useKV } from '@github/spark/hooks';
import { FileUpload } from '@/components/FileUpload';
import { ProcessingStatus } from '@/components/ProcessingStatus';
import { ResultsTable } from '@/components/ResultsTable';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { VerificationStatus, UploadedFile, EmailRecord, VerificationStats, ProcessingProgress } from '@/lib/types';
import { simulateEmailVerification, calculateStats } from '@/lib/verification';
import { Shield, Zap, CheckCircle, ArrowLeft } from '@phosphor-icons/react';
import { toast } from 'sonner';

function App() {
  const [status, setStatus] = useState<VerificationStatus>('idle');
  const [currentFile, setCurrentFile] = useState<UploadedFile | null>(null);
  const [results, setResults] = useKV<EmailRecord[]>('verification-results', []);
  const [stats, setStats] = useKV<VerificationStats | null>('verification-stats', null);
  const [progress, setProgress] = useState<ProcessingProgress>({
    current: 0,
    total: 0,
    stage: 'Initializing',
    estimated_remaining: 0
  });

  const handleFileUploaded = (file: UploadedFile) => {
    setCurrentFile(file);
    setStatus('processing');
    startVerification(file);
    toast.success(`Starting verification of ${file.emails.length} emails`);
  };

  const startVerification = async (file: UploadedFile) => {
    const startTime = Date.now();
    const newResults: EmailRecord[] = [];
    const totalEmails = file.emails.length;
    
    setProgress({
      current: 0,
      total: totalEmails,
      stage: 'Starting verification process',
      estimated_remaining: totalEmails * 1000 // Rough estimate
    });

    const stages = [
      'Syntax validation',
      'Domain analysis', 
      'MX record lookup',
      'SMTP verification',
      'Deliverability scoring'
    ];

    // Process emails in batches to simulate realistic processing
    const batchSize = Math.min(10, Math.max(1, Math.floor(totalEmails / 20)));
    
    for (let i = 0; i < totalEmails; i += batchSize) {
      const batch = file.emails.slice(i, i + batchSize);
      const currentStage = stages[Math.floor((i / totalEmails) * stages.length)];
      
      // Process batch
      for (const email of batch) {
        const result = simulateEmailVerification(email);
        newResults.push(result);
        
        const processed = newResults.length;
        const remaining = totalEmails - processed;
        const avgTimePerEmail = (Date.now() - startTime) / processed;
        
        setProgress({
          current: processed,
          total: totalEmails,
          stage: currentStage,
          estimated_remaining: remaining * avgTimePerEmail
        });
        
        // Add small delay to make it feel realistic
        await new Promise(resolve => setTimeout(resolve, Math.random() * 100 + 50));
      }
    }

    // Calculate final stats
    const finalStats = calculateStats(newResults);
    
    setResults(newResults);
    setStats(finalStats);
    setStatus('completed');
    
    toast.success(`Verification completed! Processed ${totalEmails} emails in ${((Date.now() - startTime) / 1000).toFixed(1)}s`);
  };

  const resetApp = () => {
    setStatus('idle');
    setCurrentFile(null);
    setResults([]);
    setStats(null);
    setProgress({ current: 0, total: 0, stage: 'Initializing', estimated_remaining: 0 });
  };

  const renderHeader = () => (
    <div className="border-b bg-card">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Shield className="text-primary" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">EmailVerify Pro</h1>
              <p className="text-sm text-muted-foreground">Professional Email Verification</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
              <Zap size={12} className="mr-1" />
              Demo Mode
            </Badge>
            {status !== 'idle' && (
              <Button variant="outline" onClick={resetApp} size="sm">
                <ArrowLeft size={16} className="mr-2" />
                New Verification
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderLandingPage = () => (
    <div className="space-y-12">
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-foreground">
            Verify Email Deliverability with Confidence
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional-grade email verification that checks syntax, MX records, SMTP validity, 
            and deliverability scoring to ensure your email campaigns reach real inboxes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card>
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                <CheckCircle className="text-primary" size={24} />
              </div>
              <CardTitle className="text-lg">Comprehensive Validation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Syntax checking, MX record lookup, SMTP verification, and deliverability analysis
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                <Zap className="text-accent" size={24} />
              </div>
              <CardTitle className="text-lg">Lightning Fast</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                High-performance processing with concurrent verification for rapid results
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                <Shield className="text-blue-600" size={24} />
              </div>
              <CardTitle className="text-lg">Enterprise Ready</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Professional-grade accuracy with detailed reporting and multiple export formats
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <FileUpload onFileUploaded={handleFileUploaded} isUploading={status === 'uploading'} />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {renderHeader()}
      
      <main className="container mx-auto px-6 py-8">
        {status === 'idle' && renderLandingPage()}
        
        {status === 'processing' && currentFile && (
          <ProcessingStatus progress={progress} fileName={currentFile.name} />
        )}
        
        {status === 'completed' && results.length > 0 && stats && currentFile && (
          <ResultsTable 
            results={results} 
            stats={stats} 
            fileName={currentFile.name}
          />
        )}
      </main>
      
      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Shield className="text-primary" size={20} />
              <span className="font-semibold text-foreground">EmailVerify Pro</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional email verification system demo. Built with React, TypeScript, and Tailwind CSS.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
              <span>✓ Syntax Validation</span>
              <span>✓ MX Record Lookup</span>
              <span>✓ SMTP Verification</span>
              <span>✓ Deliverability Scoring</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;