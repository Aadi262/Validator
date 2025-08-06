import Papa from 'papaparse';

export const validateCsv = (file: File): Promise<string[]> => {
    return new Promise((resolve, reject) => {
        if (file.type !== 'text/csv') {
            return reject('File type must be .csv');
        }

        Papa.parse(file, {
            complete: (results) => {
                const headers = results.data[0] as string[];
                const emailColumnIndex = headers.indexOf('email');

                if (emailColumnIndex === -1) {
                    return reject('CSV must contain an email column');
                }

                const emails = results.data.slice(1).map((row: any) => row[emailColumnIndex]);
                resolve(emails);
            },
            error: (error) => {
                reject('Error parsing CSV: ' + error.message);
            }
        });
    });
};