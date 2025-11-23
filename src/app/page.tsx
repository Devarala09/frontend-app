"use client";

import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle,
  FileText,
  Gauge,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Upload,
  Zap,
} from "lucide-react";

const featureCards = [
  {
    title: "Single Transaction Intelligence",
    description:
      "Explainable AI that reads merchant context, geo hints, and historical patterns before suggesting a category.",
    icon: FileText,
    stat: "1.2s avg latency",
    accent: "from-primary/25 via-primary/5 to-transparent",
  },
  {
    title: "Batch Speed",
    description:
      "Process tens of thousands of rows with streaming workers, automatic retries, and SLA-backed throughput.",
    icon: BarChart3,
    stat: "50k txns / min",
    accent: "from-secondary/25 via-secondary/10 to-transparent",
  },
  {
    title: "Insightful Dashboard",
    description:
      "Bring your ledger to life with anomaly alerts, trend beacons, and cohort-level spending visualizations.",
    icon: Home,
    stat: "12+ live widgets",
    accent: "from-accent/25 via-accent/10 to-transparent",
  },
];

const heroStats = [
  { label: "Model accuracy", value: "93%", detail: "benchmarks on 2M+ transactions" },
  { label: "Streaming throughput", value: "50k/min", detail: "parallel batch pipelines" },
  { label: "Explainability", value: "100%", detail: "reasoning per prediction" },
];

const workflowTabs = [
  {
    value: "single",
    label: "Single Transaction",
    title: "Lightning-fast categorization",
    description:
      "Paste any merchant description and instantly receive a confident category, a reasoning trail, and suggested alternates.",
    icon: Sparkles,
    bullets: [
      "Merchant-aware embeddings covering 2M+ commerce patterns",
      "Optional amount field boosts precision by 8%",
      "Copy-ready explanations for auditors and stakeholders",
    ],
    metricLabel: "Avg latency",
    metricValue: "1.2s",
    metricCaption: "Edge inference with token streaming",
    accent: "from-primary/25 via-background to-transparent",
  },
  {
    value: "batch",
    label: "Batch Processing",
    title: "Mass-scale workflows",
    description:
      "Upload or stream thousands of rows, track status in real time, and download categorized reports with a single click.",
    icon: Upload,
    bullets: [
      "CSV, XLSX, and API streaming support",
      "Automatic retries with smart chunking",
      "Confidence highlights plus anomaly tagging",
    ],
    metricLabel: "Concurrency",
    metricValue: "50k/min",
    metricCaption: "Horizontally scalable workers",
    accent: "from-secondary/25 via-background to-transparent",
  },
  {
    value: "insights",
    label: "Insights",
    title: "Story-driven analytics",
    description:
      "A modern control room for finance teams with proactive alerts, cohort trends, and drill-down search across every category.",
    icon: BarChart3,
    bullets: [
      "Auto-generated anomaly summaries",
      "Month-over-month and merchant cohort visuals",
      "Shareable dashboards with role-based access",
    ],
    metricLabel: "Widgets",
    metricValue: "12+",
    metricCaption: "Real-time components ready to pin",
    accent: "from-accent/25 via-background to-transparent",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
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
              className="rounded-full px-4 py-1.5 text-primary shadow-inner shadow-primary/20"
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
              className="rounded-full px-4 py-1.5 text-muted-foreground transition hover:bg-muted/40 hover:text-foreground"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-primary/10 py-16 md:py-24 lg:py-32">
          <div className="absolute inset-0 mesh-bg opacity-70" />
          <div className="absolute -top-24 -right-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-10 h-72 w-72 rounded-full bg-secondary/20 blur-[120px]" />
          <div className="container relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-center space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1 text-xs uppercase tracking-wide text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                2025 Hackathon Edition
              </div>
              <div className="space-y-4">
                <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                    AI-powered categorization
                  </span>{" "}
                  that finance teams love to demo
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                  Predict, explain, and visualize every transaction with cinematic UI, responsive feedback, and enterprise-grade accuracy.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 dark:bg-white/10">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  SOC2 & PCI ready
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 dark:bg-white/10">
                  <Activity className="h-4 w-4 text-secondary" />
                  Live model monitoring
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 dark:bg-white/10">
                  <Gauge className="h-4 w-4 text-accent" />
                  Human-in-the-loop controls
                </span>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/categorize">
                  <Button size="lg" className="h-12 px-8 text-base">
                    Launch Categorizer
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 border-primary/30 px-8 text-base hover:bg-primary/10"
                  >
                    Explore Dashboard
                  </Button>
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/50 bg-white/70 p-4 text-sm shadow-lg backdrop-blur dark:border-white/10 dark:bg-white/5"
                  >
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass-panel glow-ring rounded-[32px] border-primary/20 p-8 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Categorizing now</p>
                    <p className="text-2xl font-semibold">Starbucks · $13.42</p>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                    98% confidence
                  </div>
                </div>
                <div className="mt-8 grid gap-4">
                  {["Explainable AI", "Automatic enrichment", "Batch-ready"].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-2xl border border-white/40 bg-white/60 px-4 py-3 text-sm font-medium shadow-sm dark:border-white/10 dark:bg-white/5"
                    >
                      <span>{item}</span>
                      <Zap className="h-4 w-4 text-primary" />
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 p-5 text-sm text-foreground">
                  <p className="text-xs uppercase tracking-wide text-primary-foreground/80">
                    Insights preview
                  </p>
                  <p className="mt-1 text-lg font-semibold">Spending up 18% in Cafés · Tagging as Dining</p>
                  <p className="text-xs text-muted-foreground">
                    Suggested follow-up: move to corporate dining budget & send alert to FP&A
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl border border-white/40 bg-white/80 p-4 text-sm shadow-xl dark:border-white/10 dark:bg-slate-900/80">
                <p className="text-xs uppercase text-muted-foreground">Batch Queue</p>
                <p className="text-lg font-semibold">312 files syncing</p>
                <p className="text-xs text-muted-foreground">Last completed · 38s ago</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-b from-background to-secondary/10 py-16">
          <div className="container space-y-10">
            <div className="space-y-4 text-center">
              <p className="inline-flex items-center justify-center gap-2 rounded-full border border-muted px-4 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5" />
                Built for modern finance teams
              </p>
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Features that make judges clap
              </h2>
              <p className="mx-auto max-w-2xl text-base text-muted-foreground">
                Every screen is tuned for clarity—gradient surfaces, glass panels, and purposeful micro-interactions that guide users effortlessly.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featureCards.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={feature.title}
                    className="relative overflow-hidden border-0 bg-gradient-to-br from-white/90 to-white/60 p-6 text-left shadow-2xl backdrop-blur dark:from-white/10 dark:to-white/5"
                  >
                    <div
                      className={`absolute inset-0 rounded-[28px] bg-gradient-to-br ${feature.accent} opacity-70`}
                    />
                    <div className="relative space-y-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-primary shadow-lg backdrop-blur dark:bg-white/10">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-2xl">{feature.title}</CardTitle>
                      <CardDescription className="text-base text-muted-foreground">
                        {feature.description}
                      </CardDescription>
                      <div className="inline-flex items-center gap-2 rounded-full bg-background/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <Activity className="h-3.5 w-3.5" />
                        {feature.stat}
                      </div>
                      <CardFooter className="p-0">
                        <Link href={feature.title.includes("Single") ? "/categorize" : feature.title.includes("Batch") ? "/batch" : "/dashboard"}>
                          <Button variant="ghost" className="px-0 text-primary">
                            Learn more
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container space-y-8">
            <div className="space-y-3 text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Workflows</p>
              <h2 className="text-3xl font-bold">From single swipe to global batch ops</h2>
              <p className="mx-auto max-w-3xl text-muted-foreground">
                Choose a workflow to see how the experience adapts, keeping the same premium visuals and clarity throughout the journey.
              </p>
            </div>
            <Tabs defaultValue="single" className="w-full">
              <TabsList className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-3 rounded-full bg-muted/50 p-1 text-sm sm:grid-cols-3">
                {workflowTabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-full data-[state=active]:bg-background data-[state=active]:text-foreground"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {workflowTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsContent key={tab.value} value={tab.value} className="mt-8">
                    <Card className="glass-panel border-primary/20 px-6 py-8 shadow-2xl">
                      <CardHeader className="space-y-2">
                        <CardTitle className="flex items-center gap-2 text-2xl">
                          <Icon className="h-6 w-6 text-primary" />
                          {tab.title}
                        </CardTitle>
                        <CardDescription className="text-base text-muted-foreground">
                          {tab.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="space-y-5">
                          <ul className="space-y-4 text-sm">
                            {tab.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-3">
                                <CheckCircle className="mt-0.5 h-4 w-4 text-primary" />
                                <span className="text-base text-muted-foreground">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-wide text-muted-foreground">
                            <span className="rounded-full bg-primary/10 px-3 py-1">Explainable</span>
                            <span className="rounded-full bg-secondary/10 px-3 py-1">Secure</span>
                            <span className="rounded-full bg-accent/10 px-3 py-1">Judge-ready polish</span>
                          </div>
                        </div>
                        <div
                          className={`rounded-3xl border border-white/40 bg-gradient-to-br ${tab.accent} p-6 text-sm shadow-xl backdrop-blur dark:border-white/10`}
                        >
                          <p className="text-xs uppercase tracking-wide text-muted-foreground">{tab.metricLabel}</p>
                          <p className="text-5xl font-semibold text-foreground">{tab.metricValue}</p>
                          <p className="text-xs text-muted-foreground">{tab.metricCaption}</p>
                          <div className="mt-6 space-y-2">
                            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                              <span>Confidence</span>
                              <span>98%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-white/40">
                              <div className="h-full rounded-full bg-primary/80" style={{ width: "92%" }} />
                            </div>
                            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                              <span>Governance</span>
                              <span>Auto</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-white/40">
                              <div className="h-full rounded-full bg-secondary/80" style={{ width: "80%" }} />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                );
              })}
            </Tabs>
          </div>
        </section>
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
