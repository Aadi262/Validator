import React from 'react';

interface Result {
    email: string;
    status: 'valid' | 'invalid' | 'catch-all' | 'disposable' | 'role-based';
    score: number;
    smtpResponse: string;
}

interface ResultsTableProps {
    results: Result[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ results }) => {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300">
                <thead>
                    <tr>
                        <th className="py-2 px-4 border-b">Email</th>
                        <th className="py-2 px-4 border-b">Status</th>
                        <th className="py-2 px-4 border-b">Score</th>
                        <th className="py-2 px-4 border-b">SMTP Response</th>
                    </tr>
                </thead>
                <tbody>
                    {results.map((result, index) => (
                        <tr key={index} className="hover:bg-gray-100">
                            <td className="py-2 px-4 border-b">{result.email}</td>
                            <td className="py-2 px-4 border-b">{result.status}</td>
                            <td className="py-2 px-4 border-b">{result.score.toFixed(2)}</td>
                            <td className="py-2 px-4 border-b">{result.smtpResponse}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ResultsTable;