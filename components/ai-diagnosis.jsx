"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function AIDiagnosis() {
  const [q, setQ] = useState("")
  const [a, setA] = useState("")
  const [loading, setLoading] = useState(false)

  async function ask() {
    if (!q.trim()) return
    setLoading(true)
    setA("")
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query:
            "You are a medical triage assistant. Given patient symptoms, suggest possible conditions, red flags, and recommended next steps. " +
            "User symptoms: " +
            q,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "Failed")
      setA(data.response)
    } catch (err) {
      toast.error(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="smooth-colors">
      <CardHeader>
        <CardTitle>AI Diagnosis (Triage)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Describe your symptoms, duration, and any relevant history..."
        />
        <Button onClick={ask} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze"}
        </Button>
        {a && <div className="rounded-md bg-secondary p-4 text-sm whitespace-pre-wrap">{a}</div>}
      </CardContent>
    </Card>
  )
}
