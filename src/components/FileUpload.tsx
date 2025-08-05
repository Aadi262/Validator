import { useState, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, AlertCircle } from '@phosphor-icons/react';
import { parseCSV } from '@/lib/verification';
import { UploadedFile } from '@/lib/types';

interface FileUploadProps {
  onFileUploaded: (file: UploadedFile) => void;
  isUploading: boolean;
}

export function FileUpload({ onFileUploaded, isUploading }: FileUploadProps) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileRead = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const { emails, columns } = parseCSV(content);
        
        if (emails.length === 0) {
          setError('No valid email addresses found in the file.');
          return;
        }

        onFileUploaded({
          name: file.name,
          size: file.size,
          emails,
          columns
        });
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to parse CSV file');
      }
    };
    reader.readAsText(file);
  }, [onFileUploaded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const csvFile = files.find(file => file.name.toLowerCase().endsWith('.csv'));
    
    if (!csvFile) {
      setError('Please upload a CSV file.');
      return;
    }

    handleFileRead(csvFile);
  }, [handleFileRead]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileRead(file);
    }
  }, [handleFileRead]);

  const downloadSample = () => {
    const sampleCSV = `email,name,company
john.doe@example.com,John Doe,Example Corp
jane.smith@gmail.com,Jane Smith,Tech Solutions
invalid-email,Invalid User,Bad Data
support@company.com,Support Team,Company Inc
user@10minutemail.com,Temp User,Disposable Mail`;
    
    const blob = new Blob([sampleCSV], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-emails.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Upload Email List</h2>
        <p className="text-muted-foreground">
          Upload a CSV file containing email addresses to verify their deliverability
        </p>
      </div>

      <Card
        className={`border-2 border-dashed transition-all duration-200 ${
          dragOver
            ? 'border-primary bg-primary/5'
            : error
            ? 'border-destructive bg-destructive/5'
            : 'border-border hover:border-primary/50'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
          {error ? (
            <AlertCircle size={48} className="text-destructive" />
          ) : (
            <Upload size={48} className={`${dragOver ? 'text-primary' : 'text-muted-foreground'}`} />
          )}
          
          <div className="text-center space-y-2">
            {error ? (
              <p className="text-destructive font-medium">{error}</p>
            ) : (
              <>
                <p className="text-lg font-medium">
                  {dragOver ? 'Drop your CSV file here' : 'Drag & drop your CSV file here'}
                </p>
                <p className="text-sm text-muted-foreground">
                  or click to browse your files
                </p>
              </>
            )}
          </div>

          <input
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
            disabled={isUploading}
          />
          
          <label htmlFor="file-upload">
            <Button
              variant="outline"
              disabled={isUploading}
              className="cursor-pointer"
              asChild
            >
              <span>
                <FileText className="mr-2" size={16} />
                Choose File
              </span>
            </Button>
          </label>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
        <span>Need a sample file?</span>
        <Button
          variant="link"
          onClick={downloadSample}
          className="p-0 h-auto text-primary underline"
        >
          Download sample CSV
        </Button>
      </div>

      <div className="bg-muted/50 rounded-lg p-4 space-y-2">
        <h3 className="font-medium text-sm">Requirements:</h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• CSV file format required</li>
          <li>• Must contain a column with "email" in the header</li>
          <li>• Maximum file size: 10MB</li>
          <li>• Supported formats: .csv</li>
        </ul>
      </div>
    </div>
  );
}