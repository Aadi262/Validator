import React from 'react';

interface DownloadButtonProps {
    jobId: string;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({ jobId }) => {
    const handleDownload = () => {
        const url = `${process.env.REACT_APP_API_URL}/download/${jobId}`;
        window.open(url, '_blank');
    };

    return (
        <button
            onClick={handleDownload}
            className="mt-4 bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
        >
            Download Clean CSV
        </button>
    );
};

export default DownloadButton;