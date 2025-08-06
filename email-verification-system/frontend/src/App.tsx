import React, { useState } from 'react';
import UploadForm from './components/UploadForm';
import ProgressBar from './components/ProgressBar';
import ResultsTable from './components/ResultsTable';
import DownloadButton from './components/DownloadButton';
import DarkModeToggle from './components/DarkModeToggle';
import { useJobResults } from './hooks/useJobResults';

const App: React.FC = () => {
    const [jobId, setJobId] = useState<string | null>(null);
    const { results, loading } = useJobResults(jobId);

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
            <div className="container mx-auto p-4">
                <DarkModeToggle />
                <h1 className="text-2xl font-bold mb-4">Email Verification System</h1>
                <UploadForm setJobId={setJobId} />
                {loading && <ProgressBar />}
                {results && <ResultsTable results={results} />}
                {results && <DownloadButton jobId={jobId} />}
            </div>
        </div>
    );
};

export default App;