'use client';

import { useState, useEffect } from 'react';

interface IpData {
  ip: string;
  timestamp: string;
}

export default function Home() {
  const [ipData, setIpData] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchIp = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/ip');
      if (!response.ok) throw new Error('Failed to fetch IP');
      const data = await response.json();
      setIpData(data);
    } catch (err) {
      setError('Unable to retrieve IP address');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIp();
  }, []);

  const copyToClipboard = async () => {
    if (ipData?.ip) {
      await navigator.clipboard.writeText(ipData.ip);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <>
      <div className="gradient-bg" />
      <div className="grid-pattern" />
      
      <main className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-10 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-sm text-indigo-300 font-medium tracking-wide">Live Detection</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
              <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                Your Public IP
              </span>
            </h1>
            <p className="text-zinc-500 text-lg">
              No third-party APIs. Server-side detection.
            </p>
          </div>

          {/* IP Card */}
          <div className="ip-card rounded-2xl p-8 animate-fade-in animate-delay-100">
            {loading ? (
              <div className="space-y-4">
                <div className="skeleton h-12 rounded-lg w-3/4 mx-auto" />
                <div className="skeleton h-4 rounded w-1/2 mx-auto" />
              </div>
            ) : error ? (
              <div className="text-center py-4">
                <div className="text-red-400 mb-4">
                  <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <p className="text-zinc-400">{error}</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="mb-6">
                  <p className="ip-display text-4xl md:text-5xl font-mono font-bold text-indigo-400 tracking-wider">
                    {ipData?.ip}
                  </p>
                </div>
                
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={copyToClipboard}
                    className="copy-btn flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-zinc-300 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <span>Copy IP</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={fetchIp}
                    className="copy-btn flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-zinc-300 hover:text-white"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>Refresh</span>
                  </button>
                </div>

                {ipData?.timestamp && (
                  <p className="mt-6 text-xs text-zinc-600">
                    Last checked: {formatTimestamp(ipData.timestamp)}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="mt-8 grid grid-cols-2 gap-4 animate-fade-in animate-delay-200">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-sm font-medium text-zinc-300">Privacy First</span>
              </div>
              <p className="text-xs text-zinc-500">No data stored or shared with external services</p>
            </div>
            
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-sm font-medium text-zinc-300">Server-Side</span>
              </div>
              <p className="text-xs text-zinc-500">IP extracted directly from HTTP headers</p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-10 text-center animate-fade-in animate-delay-300">
            <p className="text-xs text-zinc-600">
              Built with Next.js • No third-party dependencies
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
