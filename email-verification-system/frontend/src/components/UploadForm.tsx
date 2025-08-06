import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';

const UploadForm = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState(null);

    const onDrop = (acceptedFiles) => {
        setFile(acceptedFiles[0]);
        setError(null);
    };

    const handleUpload = async () => {
        if (!file) {
            setError('Please upload a CSV file.');
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post('/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            // Handle response (e.g., store job_id for polling results)
        } catch (err) {
            setError('Error uploading file. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const { getRootProps, getInputProps } = useDropzone({
        accept: '.csv',
        onDrop,
    });

    return (
        <div className="upload-form">
            <div {...getRootProps()} className="dropzone">
                <input {...getInputProps()} />
                <p>Drag 'n' drop a CSV file here, or click to select one</p>
            </div>
            {file && <p>Selected file: {file.name}</p>}
            {error && <p className="error">{error}</p>}
            <button onClick={handleUpload} disabled={uploading}>
                {uploading ? 'Uploading...' : 'Upload CSV'}
            </button>
        </div>
    );
};

export default UploadForm;