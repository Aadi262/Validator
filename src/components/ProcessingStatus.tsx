import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ProcessingProgress } from '@/lib/types';
import { CheckCircle, Clock, Zap } from '@phosphor-icons/react';

interface ProcessingStatusProps {
  progress: ProcessingProgress;
  fileName: string;
}

export function ProcessingStatus({ progress, fileName }: ProcessingStatusProps) {
  const progressPercentage = (progress.current / progress.total) * 100;
  const remainingMinutes = Math.ceil(progress.estimated_remaining / 60000);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Processing Email Verification</h2>
        <p className="text-muted-foreground">
          Verifying {progress.total.toLocaleString()} email addresses from {fileName}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="text-primary" size={20} />
            Verification Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="font-medium">
                {progress.current.toLocaleString()} / {progress.total.toLocaleString()}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{Math.round(progressPercentage)}% complete</span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                ~{remainingMinutes}m remaining
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-muted/50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">
                {progress.current.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Processed</div>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-accent">
                {(progress.total - progress.current).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Remaining</div>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">
                {Math.round((progress.current / (Date.now() - (progress.estimated_remaining * 2))) * 1000) || 0}
              </div>
              <div className="text-sm text-muted-foreground">Per Second</div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Current Stage</h4>
            <div className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <CheckCircle className="text-primary" size={20} />
              <span className="font-medium text-foreground">{progress.stage}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Verification Steps</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              {[
                'Syntax Check',
                'MX Record Lookup',
                'SMTP Validation',
                'Deliverability Analysis'
              ].map((step, index) => (
                <div
                  key={step}
                  className={`p-2 rounded text-center border ${
                    index <= Math.floor(progressPercentage / 25)
                      ? 'bg-primary/10 border-primary/30 text-primary'
                      : 'bg-muted/30 border-border text-muted-foreground'
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-muted/50 rounded-lg p-4">
        <h3 className="font-medium text-sm mb-2">What's happening?</h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Checking email syntax and format validation</li>
          <li>• Verifying domain MX records and DNS configuration</li>
          <li>• Testing SMTP server responses for deliverability</li>
          <li>• Analyzing for catch-all, disposable, and role-based addresses</li>
        </ul>
      </div>
    </div>
  );
}