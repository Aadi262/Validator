import { useEffect, useState } from 'react';
import axios from 'axios';

const useJobResults = (jobId) => {
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const response = await axios.get(`/results/${jobId}`);
                setResults(response.data as any[]);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        const intervalId = setInterval(() => {
            fetchResults();
        }, 5000); // Poll every 5 seconds

        fetchResults(); // Initial fetch

        return () => clearInterval(intervalId); // Cleanup on unmount
    }, [jobId]);

    return { results, loading, error };
};

export default useJobResults;