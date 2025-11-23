"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Layers, Upload, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { batchCategorizeTransactions, TransactionRequest } from '@/lib/api';

export default function BatchPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [inputText, setInputText] = useState('');
  const [results, setResults] = useState<any[] | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputText.trim()) {
      toast({
        title: "Error",
        description: "Please enter at least one transaction",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsLoading(true);
      
      // Parse input text - each line is a transaction
      const lines = inputText.split('\n').filter(line => line.trim());
      const transactions: TransactionRequest[] = lines.map(line => ({
        merchant_name: line.trim()
      }));
      
      const response = await batchCategorizeTransactions(transactions);
      setResults(response.predictions);
      
      toast({
        title: "Batch Processing Complete",
        description: `Successfully categorized ${response.predictions.length} transactions`,
      });
    } catch (error) {
      console.error("Error processing batch:", error);
      toast({
        title: "Error",
        description: "Failed to process batch. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background via-background/60 to-secondary/5">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-lg font-semibold">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Layers className="h-5 w-5" />
            </div>
            <span>Transaction Categorization</span>
          </Link>
          <nav className="flex items-center gap-2 text-sm font-medium">
            <Link
              href="/"
              className="rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
            >
              Home
            </Link>
            <Link
              href="/categorize"
              className="rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
            >
              Categorize
            </Link>
            <Link
              href="/batch"
              className="rounded-full px-4 py-1.5 text-primary shadow-inner shadow-primary/30"
            >
              Batch Processing
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-12 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <Link href="/" className="flex items-center text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Batch Transaction Processing</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Stream up to 50k transactions per minute, receive confident categories, and export results instantly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Streaming ready
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-secondary-foreground">
                <ShieldCheck className="h-3.5 w-3.5" />
                SLA monitored
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-accent-foreground">
                <Zap className="h-3.5 w-3.5" />
                Live alerts
              </span>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="glass-panel border-primary/20">
            <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Batch Input</CardTitle>
                    <CardDescription>
                      Enter multiple transactions, one per line. Each line should contain a merchant name or description.
                    </CardDescription>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    50k txn/min
                  </span>
                </div>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <Textarea 
                  placeholder="Enter transactions (one per line)
Example:
Walmart
Amazon
Starbucks
Gas Station
..." 
                  className="min-h-[200px]"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="flex h-11 items-center px-6 text-base">
                  {isLoading ? "Processing..." : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Process Batch
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
          
          {results && results.length > 0 && (
            <Card className="glass-panel border-primary/20">
              <CardHeader>
                <CardTitle>Batch Results</CardTitle>
                <CardDescription>
                  Categorization results for your transactions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-white/20 shadow-lg">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/60 text-muted-foreground">
                      <tr>
                        <th className="text-left p-3 font-medium">Merchant</th>
                        <th className="text-left p-3 font-medium">Category</th>
                        <th className="text-left p-3 font-medium">Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((result, index) => (
                        <tr key={index} className="border-t border-white/10 bg-white/70 text-foreground dark:bg-white/5">
                          <td className="p-3 font-medium">{inputText.split('\n').filter(line => line.trim())[index] || `Transaction ${index + 1}`}</td>
                          <td className="p-3 font-semibold text-primary">{result.predicted_category}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span className="mr-2">{Math.round(result.confidence * 100)}%</span>
                              {result.is_high_confidence && (
                                <span className="inline-flex items-center rounded-full bg-green-100/80 px-2 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-500/10 dark:text-green-200">
                                  High confidence
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
          </div>
        </div>
      </main>
      <footer className="border-t border-white/10 py-10">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <p>© 2025 Transaction Categorization System · Crafted for hackathons.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="underline-offset-4 hover:text-foreground hover:underline">
              Terms
            </Link>
            <Link href="/privacy" className="underline-offset-4 hover:text-foreground hover:underline">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
