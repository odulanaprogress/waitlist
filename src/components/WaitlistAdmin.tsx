import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Loader2, Users, RefreshCw, ArrowLeft } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface WaitlistEntry {
  email: string;
  propertyType: string;
  timestamp: string;
  queuePosition: number;
}

interface WaitlistAdminProps {
  onBack?: () => void;
}

export default function WaitlistAdmin({ onBack }: WaitlistAdminProps) {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [total, setTotal] = useState(0);

  const fetchWaitlist = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-5fa32778/waitlist/all`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch waitlist');
      }

      const data = await response.json();
      setEntries(data.entries);
      setTotal(data.total);
    } catch (error) {
      console.error('Error fetching waitlist:', error);
      setError('Failed to load waitlist entries');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWaitlist();
  }, []);

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F1A2F] via-[#1a237e] to-[#0F1A2F] p-6">
      <div className="container mx-auto max-w-6xl">
        <Card className="bg-white/10 backdrop-blur-xl border-white/20">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {onBack && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onBack}
                    className="text-white hover:bg-white/10"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                )}
                <CardTitle className="text-3xl text-white">AGENT Waitlist Admin</CardTitle>
              </div>
              <Button
                onClick={fetchWaitlist}
                disabled={isLoading}
                className="bg-[#00F5FF] hover:bg-[#00F5FF]/90 text-[#0F1A2F]"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <RefreshCw className="w-4 h-4 mr-2" />
                )}
                Refresh
              </Button>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-[#00F5FF]" />
                <span className="text-white">
                  Total Signups: <span className="font-bold text-[#00F5FF]">{total}</span>
                </span>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                {Math.max(0, 200 - total)} spots left
              </Badge>
            </div>
          </CardHeader>

          <CardContent>
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg mb-4">
                {error}
              </div>
            )}

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-[#00F5FF]" />
              </div>
            ) : entries.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                No waitlist entries yet. Share your waitlist page to start collecting signups!
              </div>
            ) : (
              <div className="rounded-lg border border-white/20 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-white/5 border-white/20 hover:bg-white/5">
                      <TableHead className="text-[#00F5FF]">#</TableHead>
                      <TableHead className="text-[#00F5FF]">Email</TableHead>
                      <TableHead className="text-[#00F5FF]">Property Type</TableHead>
                      <TableHead className="text-[#00F5FF]">Joined Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entries.map((entry) => (
                      <TableRow
                        key={entry.queuePosition}
                        className="border-white/10 hover:bg-white/5 transition-colors"
                      >
                        <TableCell className="text-white font-semibold">
                          #{entry.queuePosition}
                        </TableCell>
                        <TableCell className="text-white font-mono text-sm">
                          {entry.email}
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-[#00F5FF]/20 text-[#00F5FF] border-[#00F5FF]/30">
                            {entry.propertyType}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-300 text-sm">
                          {formatDate(entry.timestamp)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {!isLoading && entries.length > 0 && (
              <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="text-sm text-gray-300">
                  <span className="font-semibold text-white">Export tip:</span> You can select and copy the table data above to paste into a spreadsheet.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
