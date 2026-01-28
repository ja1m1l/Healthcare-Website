"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function AIAssistant() {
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
        body: JSON.stringify({ query: q }),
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
        <CardTitle>General Health Assistant</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask a general health question..." />
        <Button onClick={ask} disabled={loading}>
          {loading ? "Thinking..." : "Ask"}
        </Button>
        {a && <div className="rounded-md bg-secondary p-4 text-sm whitespace-pre-wrap">{a}</div>}
      </CardContent>
    </Card>
  )
}
