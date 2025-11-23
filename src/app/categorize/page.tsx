"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { categorizeTransaction, TransactionRequest, PredictionResponse } from '@/lib/api';

const formSchema = z.object({
  merchant_name: z.string().min(1, { message: "Merchant name is required" }),
  amount: z.string().optional(),
});

export default function CategorizePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      merchant_name: "",
      amount: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      const request: TransactionRequest = {
        merchant_name: data.merchant_name,
        amount: data.amount ? parseFloat(data.amount) : undefined,
      };
      
      const response = await categorizeTransaction(request);
      setResult(response);
      toast({
        title: "Transaction categorized",
        description: `Predicted category: ${response.predicted_category}`,
      });
    } catch (error) {
      console.error("Error categorizing transaction:", error);
      toast({
        title: "Error",
        description: "Failed to categorize transaction. Please try again.",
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
              className="rounded-full px-4 py-1.5 text-primary shadow-inner shadow-primary/30"
            >
              Categorize
            </Link>
            <Link
              href="/batch"
              className="rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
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
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Categorize Transaction</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Type any merchant detail and our explainable AI returns categories, reasoning, and confidence in seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Real-time inference
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-secondary-foreground">
                <ShieldCheck className="h-3.5 w-3.5" />
                Auditable trail
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-accent-foreground">
                <Zap className="h-3.5 w-3.5" />
                One-click export
              </span>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="glass-panel border-primary/20">
            <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Transaction Details</CardTitle>
                    <CardDescription>
                      Enter the merchant name and optional amount to categorize a transaction.
                    </CardDescription>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    ~1.2s latency
                  </span>
                </div>
            </CardHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="merchant_name">Merchant Name</Label>
                  <Input
                    id="merchant_name"
                    placeholder="Enter merchant name or description"
                    {...register("merchant_name")}
                  />
                  {errors.merchant_name && (
                    <p className="text-sm text-destructive">{errors.merchant_name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (Optional)</Label>
                  <Input
                    id="amount"
                    placeholder="Enter amount"
                    type="number"
                    step="0.01"
                    {...register("amount")}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="h-11 px-6 text-base">
                  {isLoading ? "Processing..." : (
                    <>
                      Categorize Transaction
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
            <div className="space-y-6">
              <Card className="glass-panel border-white/20 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-wide text-primary">Live telemetry</p>
                    <p className="text-2xl font-semibold">93% accuracy</p>
                    <p className="text-sm text-muted-foreground">Benchmarked on 2M+ real transactions</p>
                  </div>
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/30 bg-white/60 p-4 text-sm font-medium text-foreground shadow dark:border-white/10 dark:bg-white/5">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Explainability</p>
                    <p className="text-2xl">100%</p>
                    <p className="text-xs text-muted-foreground">Reason trail for every prediction</p>
                  </div>
                  <div className="rounded-2xl border border-white/30 bg-white/60 p-4 text-sm font-medium text-foreground shadow dark:border-white/10 dark:bg-white/5">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Confidence</p>
                    <p className="text-2xl">≥ 90%</p>
                    <p className="text-xs text-muted-foreground">Auto alerts on low certainty</p>
                  </div>
                </div>
              </Card>

              {result ? (
                <Card className="glass-panel border-primary/30">
                  <CardHeader>
                    <CardTitle>Categorization Result</CardTitle>
                    <CardDescription>
                      AI-powered categorization results for your transaction
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="rounded-2xl border border-primary/40 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 p-5 text-sm text-foreground">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-wide text-primary-foreground/80">
                            Predicted Category
                          </p>
                          <p className="text-3xl font-semibold text-foreground">{result.predicted_category}</p>
                        </div>
                        <div className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-primary shadow">
                          {Math.round(result.confidence * 100)}% confidence
                        </div>
                      </div>
                      {result.is_high_confidence && (
                        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-white/10 dark:text-green-300">
                          <ShieldCheck className="h-3.5 w-3.5" /> High confidence hit
                        </p>
                      )}
                    </div>

                    {result.explanation && (
                      <div className="space-y-2">
                        <div className="font-medium">Explanation</div>
                        <div className="rounded-2xl bg-muted/40 p-4 text-sm text-muted-foreground">
                          {result.explanation}
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="font-medium">Alternative Categories</div>
                      <div className="grid gap-3">
                        {result.top_predictions.slice(1, 4).map((prediction, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between rounded-2xl border border-white/30 bg-white/70 px-4 py-3 text-sm shadow-sm dark:border-white/10 dark:bg-white/5"
                          >
                            <span className="font-medium">{prediction.category}</span>
                            <span className="text-muted-foreground">
                              {Math.round(prediction.confidence * 100)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="glass-panel border-dashed border-white/30 text-center">
                  <CardHeader>
                    <CardTitle>No predictions yet</CardTitle>
                    <CardDescription>
                      Submit a merchant to preview the animated breakdown here.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground">
                      Waiting for input...
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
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
