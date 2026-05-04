import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Search,
  Globe,
  Zap,
  Shield,
  Cloud,
  Server,
  Database,
  Check,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-[var(--primary)] opacity-20 blur-[100px]"></div>

          <div className="container relative mx-auto px-4 text-center">
            <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--background)]/50 px-3 py-1 text-sm text-[var(--muted-foreground)] backdrop-blur-sm mb-8">
              <span className="flex h-2 w-2 rounded-full bg-[var(--primary)] mr-2"></span>
              Next-Gen Hosting Platform
            </div>

            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl">
              Deploy{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-blue-400">
                faster
              </span>
              .<br className="hidden sm:block" /> Host better.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--muted-foreground)] sm:text-xl leading-relaxed">
              The all-in-one platform for deploying web applications,
              registering domains, and managing databases with zero
              configuration required.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 text-lg rounded-full"
                >
                  Start Deploying Free
                  <Zap className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#pricing">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 text-lg rounded-full bg-[var(--background)]"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Domain Search Section */}
        <section
          id="domains"
          className="py-24 bg-[var(--muted)]/50 border-y border-[var(--border)]"
        >
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Find your perfect domain
              </h2>
              <p className="mt-4 text-lg text-[var(--muted-foreground)]">
                Search, register, and connect your custom domain to your
                projects in seconds.
              </p>
            </div>

            <div className="mx-auto max-w-4xl bg-[var(--card)] p-4 sm:p-6 rounded-2xl shadow-sm border border-[var(--border)]">
              <form className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Input
                    type="text"
                    placeholder="Find your perfect domain name..."
                    className="h-16 pl-12 text-lg rounded-xl border-[var(--border)]"
                    icon={<Globe className="h-6 w-6" />}
                  />
                </div>
                <Button
                  size="lg"
                  className="h-16 px-8 rounded-xl text-lg w-full sm:w-auto"
                >
                  Search
                  <Search className="ml-2 h-5 w-5" />
                </Button>
              </form>

              <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm font-medium text-[var(--muted-foreground)]">
                <span className="flex items-center">
                  <span className="text-[var(--foreground)] font-bold mr-1">
                    .com
                  </span>{" "}
                  $9.99/yr
                </span>
                <span className="flex items-center">
                  <span className="text-[var(--foreground)] font-bold mr-1">
                    .io
                  </span>{" "}
                  $39.99/yr
                </span>
                <span className="flex items-center">
                  <span className="text-[var(--foreground)] font-bold mr-1">
                    .dev
                  </span>{" "}
                  $14.99/yr
                </span>
                <span className="flex items-center">
                  <span className="text-[var(--foreground)] font-bold mr-1">
                    .app
                  </span>{" "}
                  $14.99/yr
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Everything you need to ship
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Cloud className="h-8 w-8" />,
                  title: "Global CDN",
                  desc: "Deploy your assets to the edge globally for lightning-fast load times everywhere.",
                },
                {
                  icon: <Shield className="h-8 w-8" />,
                  title: "DDoS Protection",
                  desc: "Enterprise-grade security included automatically on all plans.",
                },
                {
                  icon: <Database className="h-8 w-8" />,
                  title: "Managed Databases",
                  desc: "One-click PostgreSQL, MySQL, and Redis databases fully managed for you.",
                },
                {
                  icon: <Server className="h-8 w-8" />,
                  title: "Auto-Scaling",
                  desc: "Never worry about traffic spikes. Our infrastructure scales dynamically.",
                },
                {
                  icon: <Globe className="h-8 w-8" />,
                  title: "Custom Domains",
                  desc: "Connect custom domains with automatic free SSL certificates.",
                },
                {
                  icon: <Zap className="h-8 w-8" />,
                  title: "Instant Rollbacks",
                  desc: "Revert to any previous deployment instantly if something goes wrong.",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="p-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--foreground)] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="py-24 bg-[var(--muted)]/30 border-t border-[var(--border)]"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
                Start for free, then upgrade as you grow. No hidden fees or
                surprise charges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Hobby Plan */}
              <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-[var(--foreground)]">
                    Hobby
                  </h3>
                  <p className="mt-2 text-[var(--muted-foreground)]">
                    Perfect for personal projects and experiments.
                  </p>
                </div>
                <div className="mb-6 flex items-baseline text-[var(--foreground)]">
                  <span className="text-5xl font-extrabold tracking-tight">
                    $0
                  </span>
                  <span className="ml-1 text-xl font-semibold text-[var(--muted-foreground)]">
                    /mo
                  </span>
                </div>
                <ul className="mb-8 space-y-4 flex-1">
                  {[
                    "3 Projects",
                    "Custom domains",
                    "Automatic SSL",
                    "Community Support",
                  ].map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center text-[var(--muted-foreground)]"
                    >
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full h-12 rounded-xl text-base"
                >
                  Get Started
                </Button>
              </div>

              {/* Pro Plan */}
              <div className="rounded-3xl border-2 border-[var(--primary)] bg-[var(--card)] p-8 shadow-md relative flex flex-col transform md:-translate-y-4">
                <div className="absolute top-0 right-8 transform -translate-y-1/2">
                  <span className="bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                    Most Popular
                  </span>
                </div>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-[var(--foreground)]">
                    Pro
                  </h3>
                  <p className="mt-2 text-[var(--muted-foreground)]">
                    For professional developers and small teams.
                  </p>
                </div>
                <div className="mb-6 flex items-baseline text-[var(--foreground)]">
                  <span className="text-5xl font-extrabold tracking-tight">
                    $20
                  </span>
                  <span className="ml-1 text-xl font-semibold text-[var(--muted-foreground)]">
                    /mo
                  </span>
                  <span className="ml-2 text-sm text-[var(--muted-foreground)]">
                    per user
                  </span>
                </div>
                <ul className="mb-8 space-y-4 flex-1">
                  {[
                    "Unlimited Projects",
                    "Premium Edge Network",
                    "1TB Bandwidth",
                    "Managed Database (10GB)",
                    "Email Support",
                  ].map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center text-[var(--foreground)]"
                    >
                      <Check className="h-5 w-5 text-[var(--primary)] mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full h-12 rounded-xl text-base shadow-lg shadow-[var(--primary)]/20">
                  Upgrade to Pro
                </Button>
              </div>

              {/* Enterprise Plan */}
              <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-[var(--foreground)]">
                    Enterprise
                  </h3>
                  <p className="mt-2 text-[var(--muted-foreground)]">
                    Custom solutions for high-performance needs.
                  </p>
                </div>
                <div className="mb-6 flex items-baseline text-[var(--foreground)]">
                  <span className="text-4xl font-extrabold tracking-tight">
                    Custom
                  </span>
                </div>
                <ul className="mb-8 space-y-4 flex-1">
                  {[
                    "Dedicated Infrastructure",
                    "99.99% Uptime SLA",
                    "Unlimited Bandwidth",
                    "Advanced Security",
                    "24/7 Phone Support",
                  ].map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center text-[var(--muted-foreground)]"
                    >
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full h-12 rounded-xl text-base"
                >
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
