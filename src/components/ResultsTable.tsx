import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { EmailRecord, VerificationStats } from '@/lib/types';
import { generateCSV, downloadFile } from '@/lib/verification';
import { 
  Download, 
  CheckCircle, 
  XCircle, 
  Warning, 
  Trash, 
  User, 
  Question,
  MagnifyingGlass,
  Funnel
} from '@phosphor-icons/react';

interface ResultsTableProps {
  results: EmailRecord[];
  stats: VerificationStats;
  fileName: string;
}

export function ResultsTable({ results, stats, fileName }: ResultsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  const filteredResults = results.filter(result => {
    const matchesSearch = result.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === 'all' || result.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredResults.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResults = filteredResults.slice(startIndex, startIndex + itemsPerPage);

  const getStatusIcon = (status: EmailRecord['status']) => {
    switch (status) {
      case 'valid': return <CheckCircle className="text-green-600" size={16} />;
      case 'invalid': return <XCircle className="text-red-600" size={16} />;
      case 'catch-all': return <Question className="text-blue-600" size={16} />;
      case 'disposable': return <Trash className="text-orange-600" size={16} />;
      case 'role-based': return <User className="text-purple-600" size={16} />;
      case 'risky': return <Warning className="text-yellow-600" size={16} />;
      default: return null;
    }
  };

  const getStatusColor = (status: EmailRecord['status']) => {
    switch (status) {
      case 'valid': return 'bg-green-100 text-green-800 border-green-200';
      case 'invalid': return 'bg-red-100 text-red-800 border-red-200';
      case 'catch-all': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'disposable': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'role-based': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'risky': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600 font-semibold';
    if (score >= 0.6) return 'text-blue-600 font-medium';
    if (score >= 0.4) return 'text-yellow-600 font-medium';
    return 'text-red-600 font-medium';
  };

  const handleDownload = (format: 'csv' | 'json') => {
    const timestamp = new Date().toISOString().split('T')[0];
    const baseFileName = fileName.replace('.csv', '');
    
    if (format === 'csv') {
      const csvContent = generateCSV(filteredResults);
      downloadFile(csvContent, `${baseFileName}_verified_${timestamp}.csv`, 'text/csv');
    } else {
      const jsonContent = JSON.stringify({ stats, results: filteredResults }, null, 2);
      downloadFile(jsonContent, `${baseFileName}_verified_${timestamp}.json`, 'application/json');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Verification Results</h2>
        <p className="text-muted-foreground">
          Processed {stats.total.toLocaleString()} emails in {(stats.processing_time / 1000).toFixed(1)}s
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.valid}</div>
            <div className="text-sm text-muted-foreground">Valid</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{stats.invalid}</div>
            <div className="text-sm text-muted-foreground">Invalid</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.catch_all}</div>
            <div className="text-sm text-muted-foreground">Catch-all</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.disposable}</div>
            <div className="text-sm text-muted-foreground">Disposable</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.role_based}</div>
            <div className="text-sm text-muted-foreground">Role-based</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.risky}</div>
            <div className="text-sm text-muted-foreground">Risky</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{(stats.average_score * 100).toFixed(0)}%</div>
            <div className="text-sm text-muted-foreground">Avg Score</div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Email Verification Results</span>
            <div className="flex gap-2">
              <Button onClick={() => handleDownload('csv')} size="sm">
                <Download size={16} className="mr-2" />
                CSV
              </Button>
              <Button onClick={() => handleDownload('json')} variant="outline" size="sm">
                <Download size={16} className="mr-2" />
                JSON
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <MagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
              <Input
                placeholder="Search emails..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Funnel size={16} className="mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="valid">Valid</SelectItem>
                <SelectItem value="invalid">Invalid</SelectItem>
                <SelectItem value="catch-all">Catch-all</SelectItem>
                <SelectItem value="disposable">Disposable</SelectItem>
                <SelectItem value="role-based">Role-based</SelectItem>
                <SelectItem value="risky">Risky</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>MX</TableHead>
                  <TableHead>SMTP</TableHead>
                  <TableHead>Response</TableHead>
                  <TableHead>Suggestion</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedResults.map((result, index) => (
                  <TableRow key={`${result.email}-${index}`}>
                    <TableCell className="font-mono text-sm max-w-[250px] truncate">
                      {result.email}
                    </TableCell>
                    <TableCell>
                      <Badge className={`${getStatusColor(result.status)} flex items-center gap-1 w-fit`}>
                        {getStatusIcon(result.status)}
                        {result.status}
                      </Badge>
                    </TableCell>
                    <TableCell className={getScoreColor(result.score)}>
                      {(result.score * 100).toFixed(0)}%
                    </TableCell>
                    <TableCell>
                      {result.mx_records ? (
                        <CheckCircle className="text-green-600" size={16} />
                      ) : (
                        <XCircle className="text-red-600" size={16} />
                      )}
                    </TableCell>
                    <TableCell>
                      {result.smtp_valid ? (
                        <CheckCircle className="text-green-600" size={16} />
                      ) : (
                        <XCircle className="text-red-600" size={16} />
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground max-w-[100px] truncate">
                      {result.smtp_response}
                    </TableCell>
                    <TableCell className="text-xs text-blue-600 max-w-[150px] truncate">
                      {result.typo_suggestion || '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredResults.length)} of {filteredResults.length} results
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}