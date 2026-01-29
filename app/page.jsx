"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    title: "Medicine Directory",
    desc: "Search popular OTC and prescription medicines with hover details for quick learning.",
    color: "border-blue-400/50 text-blue-600 dark:text-blue-400",
  },
  {
    title: "Symptoms Finder",
    desc: "Look up common symptoms and see potential conditions and next steps.",
    color: "border-green-400/50 text-green-600 dark:text-green-400",
  },
  {
    title: "Disease Info",
    desc: "Browse concise disease summaries, treatments, and self‑care tips.",
    color: "border-purple-400/50 text-purple-600 dark:text-purple-400",
  },
  {
    title: "AI Assistant",
    desc: "Ask general health questions; get clear, friendly responses for guidance.",
    color: "border-pink-400/50 text-pink-600 dark:text-pink-400",
  },
  {
    title: "AI Diagnosis (Triage)",
    desc: "Describe symptoms to receive possible conditions and red flags to watch for.",
    color: "border-red-400/50 text-red-600 dark:text-red-400",
  },
  {
    title: "Store & Checkout",
    desc: "Add items to cart and complete checkout with multiple payment options.",
    color: "border-amber-400/50 text-amber-600 dark:text-amber-400",
  },
]

const values = [
  {
    title: "Clarity",
    desc: "Readable typography, accessible contrast, and focused content design.",
    color: "border-cyan-400/50 text-cyan-600 dark:text-cyan-400",
  },
  {
    title: "Speed",
    desc: "Fast navigation between pages with sidebar and mobile slide‑out menu.",
    color: "border-teal-400/50 text-teal-600 dark:text-teal-400",
  },
  {
    title: "Privacy",
    desc: "Only essential data is stored. Accounts and orders live in Postgres.",
    color: "border-indigo-400/50 text-indigo-600 dark:text-indigo-400",
  },
  {
    title: "Reliability",
    desc: "Serverless Postgres (Neon) and modern Next.js routing keep things robust.",
    color: "border-violet-400/50 text-violet-600 dark:text-violet-400",
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <div className="text-center space-y-6 max-w-4xl mx-auto">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            Welcome to Healthify
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Your unified healthcare companion. Explore medicines, check symptoms, read disease information,
            consult an AI assistant, and purchase essentials with secure checkout.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/medicines">
            <Button size="lg" className="gap-2">
              <span>Explore Medicines</span>
            </Button>
          </Link>
          <Link href="/symptoms">
            <Button size="lg" variant="outline">
              Check Symptoms
            </Button>
          </Link>
        </div>
      </div>

      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Features</h2>
          <p className="text-muted-foreground">Everything you need for your healthcare journey</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card
              key={f.title}
              className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm card-medical card-medical-hover"
            >
              <CardHeader>
                <div className="icon-container">
                  <span className="text-white font-bold text-lg">
                    {f.title.charAt(0)}
                  </span>
                </div>
                <CardTitle className="text-lg font-semibold">{f.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <Card className="border-0 shadow-sm card-medical card-medical-hover transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">How it works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Navigate easily using the sidebar on desktop or the menu on mobile.
            </p>
            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-semibold">1</span>
                <span className="text-muted-foreground">Browse Medicines, Symptoms, Diseases, or AI tools</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-semibold">2</span>
                <span className="text-muted-foreground">Add items from Store, then proceed to Checkout</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-semibold">3</span>
                <span className="text-muted-foreground">Create an account to track your orders</span>
              </li>
            </ol>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm card-medical card-medical-hover transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Technology & Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-muted-foreground">Next.js App Router with modern routing</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-muted-foreground">Secure Postgres for user data and orders</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                <span className="text-muted-foreground">Clean, accessible design system</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Our Values</h2>
          <p className="text-muted-foreground">What guides everything we do</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {values.map((v) => (
            <Card key={v.title} className="border-0 shadow-sm bg-amber-50/30 backdrop-blur-sm hover:bg-amber-50/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {v.title.charAt(0)}
                    </span>
                  </div>
                  {v.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{v.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t pt-16">
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-6 text-left">
            <div className="space-y-2">
              <h3 className="font-semibold">Is this medical advice?</h3>
              <p className="text-muted-foreground text-sm">
                No. Healthify provides general information only. Always consult a licensed professional for medical advice.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">How is my data stored?</h3>
              <p className="text-muted-foreground text-sm">
                Accounts and orders are stored securely in Postgres. We keep only what's needed to operate the site.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">How do I sign in?</h3>
              <p className="text-muted-foreground text-sm">
                Use the sign-in page at <code className="bg-muted px-2 py-1 rounded text-xs">/auth/signin</code>. 
                After authentication, you'll be redirected to the main page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
