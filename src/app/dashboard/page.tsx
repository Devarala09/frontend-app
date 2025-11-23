"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Gauge,
  Layers,
  PieChart,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import { ThemeToggle } from "@/components/theme-toggle";

// Mock data for the dashboard
const mockCategoryData = [
  { category: "Groceries", count: 45, percentage: 22.5 },
  { category: "Dining", count: 32, percentage: 16 },
  { category: "Entertainment", count: 28, percentage: 14 },
  { category: "Transportation", count: 25, percentage: 12.5 },
  { category: "Shopping", count: 22, percentage: 11 },
  { category: "Utilities", count: 18, percentage: 9 },
  { category: "Healthcare", count: 15, percentage: 7.5 },
  { category: "Other", count: 15, percentage: 7.5 },
];

const mockConfidenceData = {
  highConfidence: 78,
  mediumConfidence: 15,
  lowConfidence: 7,
};

export default function DashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const highlightStats = [
    {
      title: "Total Transactions",
      value: "200",
      delta: "+12% from last month",
      icon: BarChart3,
      accent: "from-primary/20 via-primary/5 to-transparent",
    },
    {
      title: "Categories Used",
      value: "8",
      delta: "+2 new categories",
      icon: PieChart,
      accent: "from-secondary/20 via-secondary/5 to-transparent",
    },
    {
      title: "High Confidence",
      value: `${mockConfidenceData.highConfidence}%`,
      delta: "+5% from last month",
      icon: Gauge,
      accent: "from-emerald-200/60 via-emerald-100/30 to-transparent",
    },
    {
      title: "User Feedback",
      value: "24",
      delta: "+12 this week",
      icon: TrendingUp,
      accent: "from-accent/30 via-accent/10 to-transparent",
    },
  ];

  useEffect(() => {
    // In a real application, you would fetch dashboard data here
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background via-background/70 to-secondary/10">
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
              className="rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
            >
              Batch Processing
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full px-4 py-1.5 text-primary shadow-inner shadow-primary/20"
            >
              Dashboard
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1">
        <div className="container space-y-10 py-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <Link href="/" className="flex items-center text-sm text-muted-foreground transition hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Monitor AI categorization accuracy, surfacing trends, and batch throughput with cinematic clarity.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Live inference
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-secondary-foreground">
                <Gauge className="h-3.5 w-3.5" />
                SLA monitored
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-accent-foreground">
                <Zap className="h-3.5 w-3.5" />
                Alert ready
              </span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {highlightStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.title}
                  className="relative overflow-hidden border-0 bg-gradient-to-br from-white/90 to-white/60 p-4 shadow-2xl backdrop-blur dark:from-white/10 dark:to-white/5"
                >
                  <div className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-br ${stat.accent} opacity-80`} />
                  <CardHeader className="relative flex flex-row items-start justify-between space-y-0 pb-2">
                    <div>
                      <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                      <div className="mt-3 text-3xl font-semibold text-foreground">{stat.value}</div>
                    </div>
                    <span className="rounded-2xl bg-white/70 p-2 text-primary shadow dark:bg-white/10">
                      <Icon className="h-4 w-4" />
                    </span>
                  </CardHeader>
                  <CardContent className="relative p-0">
                    <p className="text-xs text-muted-foreground">{stat.delta}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

        <Tabs defaultValue="categories" className="space-y-6">
          <TabsList className="flex w-full flex-wrap gap-3 rounded-full bg-muted/40 p-1 text-sm">
            <TabsTrigger
              value="categories"
              className="flex-1 rounded-full data-[state=active]:bg-background data-[state=active]:text-foreground"
            >
              Categories
            </TabsTrigger>
            <TabsTrigger
              value="confidence"
              className="flex-1 rounded-full data-[state=active]:bg-background data-[state=active]:text-foreground"
            >
              Confidence
            </TabsTrigger>
            <TabsTrigger
              value="merchants"
              className="flex-1 rounded-full data-[state=active]:bg-background data-[state=active]:text-foreground"
            >
              Top Merchants
            </TabsTrigger>
          </TabsList>
          <TabsContent value="categories" className="space-y-4">
            <Card className="glass-panel border-primary/10">
              <CardHeader>
                <CardTitle>Category Distribution</CardTitle>
                <CardDescription>Breakdown of transactions by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCategoryData.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-[30%] font-medium">{item.category}</div>
                      <div className="w-[50%]">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                      <div className="w-[20%] text-right text-sm text-muted-foreground">
                        {item.count} ({item.percentage}%)
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="confidence" className="space-y-4">
            <Card className="glass-panel border-primary/10">
              <CardHeader>
                <CardTitle>Confidence Levels</CardTitle>
                <CardDescription>Distribution of prediction confidence</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["High", "Medium", "Low"].map((level) => {
                    const key = level.toLowerCase() as keyof typeof mockConfidenceData;
                    const color = level === "High" ? "from-emerald-400 to-emerald-600" : level === "Medium" ? "from-yellow-400 to-amber-500" : "from-rose-400 to-red-500";
                    return (
                      <div key={level} className="flex items-center gap-4">
                        <div className="w-[30%] font-medium">{level} Confidence</div>
                        <div className="w-[50%]">
                          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${color}`}
                              style={{ width: `${mockConfidenceData[key]}%` }}
                            />
                          </div>
                        </div>
                        <div className="w-[20%] text-right text-sm text-muted-foreground">
                          {mockConfidenceData[key]}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="merchants" className="space-y-4">
            <Card className="glass-panel border-primary/10">
              <CardHeader>
                <CardTitle>Top Merchants</CardTitle>
                <CardDescription>Most frequent transaction sources</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <div className="grid grid-cols-3 bg-muted/60 px-4 py-2 text-sm font-medium text-muted-foreground">
                    <div>Merchant</div>
                    <div>Category</div>
                    <div className="text-right">Transactions</div>
                  </div>
                  {[
                    { merchant: "Walmart", category: "Groceries", transactions: 18 },
                    { merchant: "Amazon", category: "Shopping", transactions: 15 },
                    { merchant: "Starbucks", category: "Dining", transactions: 12 },
                    { merchant: "Uber", category: "Transportation", transactions: 10 },
                    { merchant: "Netflix", category: "Entertainment", transactions: 8 },
                  ].map((row) => (
                    <div
                      key={row.merchant}
                      className="grid grid-cols-3 border-t border-white/10 bg-white/70 px-4 py-3 text-sm text-foreground dark:bg-white/5"
                    >
                      <div className="font-medium">{row.merchant}</div>
                      <div>{row.category}</div>
                      <div className="text-right">{row.transactions}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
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
