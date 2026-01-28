"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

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
    <div className="space-y-10">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
          Welcome to Healthify
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Healthify is your unified healthcare companion. Explore medicines, check symptoms, read disease information,
          consult an AI assistant, and purchase essentials with secure checkout. Built for clarity, speed, and privacy.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          What you can do
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((f) => {
            const borderColor = f.color.split(" ")[0]
            const textColor = f.color.split(" text-")[1]
            return (
              <Card
                key={f.title}
                className={`smooth-colors hover:shadow-lg transition-all duration-300 border-2 bg-gradient-to-br from-card to-card/80 ${borderColor.replace("border", "border")}-400/50`}
              >
                <CardHeader>
                  <CardTitle
                    className={`text-base font-bold bg-gradient-to-r ${textColor === "blue-600" ? "from-blue-600 to-cyan-600" : textColor === "green-600" ? "from-green-600 to-emerald-600" : textColor === "purple-600" ? "from-purple-600 to-pink-600" : textColor === "pink-600" ? "from-pink-600 to-red-600" : textColor === "red-600" ? "from-red-600 to-orange-600" : "from-amber-600 to-yellow-600"} bg-clip-text text-transparent drop-shadow-sm`}
                  >
                    {f.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{f.desc}</CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card className="smooth-colors border-2 border-cyan-400/50 bg-gradient-to-br from-cyan-500/5 to-blue-500/5">
          <CardHeader>
            <CardTitle className="text-cyan-600 dark:text-cyan-400">How it works</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Use the left sidebar on desktop or the slide‑out menu on mobile to navigate between pages.</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Browse Medicines, Symptoms, Diseases, or AI tools.</li>
              <li>Add items from Store, then proceed to Checkout for payment and billing.</li>
              <li>Create an account from the Sign In page to keep your orders associated with your email.</li>
            </ol>
          </CardContent>
        </Card>

        <Card className="smooth-colors border-2 border-purple-400/50 bg-gradient-to-br from-purple-500/5 to-pink-500/5">
          <CardHeader>
            <CardTitle className="text-purple-600 dark:text-purple-400">Technology & Data</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li>Next.js App Router with shared layout and sticky sidebar.</li>
              <li>Postgres for user accounts and orders.</li>
              <li>Accessible color palette and smooth transitions for a calm healthcare feel.</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
          Our values
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {values.map((v) => (
            <Card key={v.title} className={`smooth-colors border-2 ${v.color}`}>
              <CardHeader>
                <CardTitle className={`text-base ${v.color.split(" text-")[1]}`}>{v.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{v.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-lg border-3 border-teal-400/50 p-6 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 text-card-foreground">
        <h2 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
          FAQ
        </h2>
        <div className="text-sm text-muted-foreground space-y-3">
          <p>
            <span className="font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Is this medical advice?
            </span>{" "}
            No. Healthify provides general information only. Always consult a licensed professional for medical advice.
          </p>
          <p>
            <span className="font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              How is my data stored?
            </span>{" "}
            Accounts and orders are stored securely in Postgres. We keep only what's needed to operate the site.
          </p>
          <p>
            <span className="font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              How do I sign in?
            </span>{" "}
            Use the full‑page sign in at{" "}
            <code className="rounded bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-400/30 px-1 py-0.5 text-orange-600 dark:text-orange-400">
              /auth/signin
            </code>
            . After authentication, you'll be redirected to the main page.
          </p>
        </div>
      </section>
    </div>
  )
}
