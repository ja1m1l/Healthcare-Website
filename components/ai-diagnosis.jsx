"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Stethoscope, AlertTriangle, Clock, User, Activity } from "lucide-react"

export default function AIDiagnosis() {
  const [symptoms, setSymptoms] = useState("")
  const [analysis, setAnalysis] = useState("")
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])

  async function analyzeSymptoms() {
    if (!symptoms.trim()) return
    setLoading(true)
    
    const newEntry = {
      id: Date.now(),
      symptoms: symptoms.trim(),
      timestamp: new Date().toLocaleString(),
      analysis: null
    }
    
    try {
      console.log("Sending request to AI Diagnosis...")
      const res = await fetch("/api/diagnosis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: symptoms.trim() }),
      })
      
      console.log("Response status:", res.status)
      const data = await res.json()
      console.log("Response data:", data)
      
      if (!res.ok) throw new Error(data?.error || "Failed")
      
      newEntry.analysis = data.response
      setHistory([newEntry, ...history])
      setAnalysis(data.response)
      setSymptoms("")
    } catch (err) {
      console.error("Error in AI Diagnosis:", err)
      toast.error(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      analyzeSymptoms()
    }
  }

  const commonSymptoms = [
    "Headache", "Fever", "Cough", "Fatigue", "Nausea", 
    "Chest pain", "Shortness of breath", "Dizziness"
  ]

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-sm bg-amber-50/30 backdrop-blur-sm hover:bg-amber-50/50 transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="icon-container">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">AI Symptom Analysis</h2>
              <p className="text-sm text-muted-foreground">• Triage Assistance</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Quick symptom suggestions */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Common symptoms (click to add):</label>
            <div className="flex flex-wrap gap-2">
              {commonSymptoms.map((symptom) => (
                <Button
                  key={symptom}
                  variant="outline"
                  size="sm"
                  onClick={() => setSymptoms(prev => prev ? `${prev}, ${symptom}` : symptom)}
                  className="text-xs hover:bg-amber-50 hover:border-teal-400"
                >
                  {symptom}
                </Button>
              ))}
            </div>
          </div>

          {/* Symptom input */}
          <div className="space-y-3">
            <label htmlFor="symptoms" className="text-sm font-medium text-foreground">
              Describe your symptoms in detail:
            </label>
            <Textarea
              id="symptoms"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Please describe your symptoms, including:
• What you're experiencing
• When it started
• Severity (1-10)
• What makes it better or worse
• Any other relevant details..."
              className="min-h-[120px] resize-none"
              disabled={loading}
            />
          </div>

          <Button 
            onClick={analyzeSymptoms} 
            disabled={loading || !symptoms.trim()}
            className="btn-medical w-full"
          >
            {loading ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-pulse" />
                Analyzing symptoms...
              </>
            ) : (
              <>
                <Stethoscope className="w-4 h-4 mr-2" />
                Analyze Symptoms
              </>
            )}
          </Button>

          {/* Analysis result */}
          {analysis && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-blue-600">
                <Activity className="w-5 h-5" />
                <h3 className="font-semibold">Analysis Results</h3>
              </div>
              <div className="bg-amber-50/30 border border-lime-200 rounded-lg p-4">
                <div className="prose prose-sm max-w-none text-sm whitespace-pre-wrap">
                  {analysis}
                </div>
              </div>
            </div>
          )}

          {/* Emergency warning */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-red-800 mb-1">Emergency Warning</p>
                <p className="text-red-700">
                  If you experience any of the following, seek immediate medical attention:
                </p>
                <ul className="mt-2 space-y-1 text-red-700">
                  <li>• Difficulty breathing or shortness of breath</li>
                  <li>• Chest pain or pressure</li>
                  <li>• Severe bleeding</li>
                  <li>• Sudden severe headache</li>
                  <li>• Loss of consciousness</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="text-xs text-muted-foreground bg-amber-50 p-3 rounded-lg">
            <p className="font-medium text-blue-600 mb-1">Important Medical Disclaimer:</p>
            <p>
              This AI symptom analysis is for informational purposes only and is not a medical diagnosis. 
              It cannot replace professional medical advice, diagnosis, or treatment. 
              Always consult with a qualified healthcare provider for any medical concerns or before making medical decisions.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* History */}
      {history.length > 0 && (
        <Card className="border-0 shadow-sm card-medical card-medical-hover transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Analyses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {history.map((entry) => (
                <div key={entry.id} className="border-l-2 border-teal-400 pl-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Symptoms Analysis</span>
                    <span className="text-xs text-muted-foreground">{entry.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground italic">{entry.symptoms}</p>
                  {entry.analysis && (
                    <details className="text-sm">
                      <summary className="cursor-pointer text-blue-600 hover:underline">View analysis</summary>
                      <div className="mt-2 p-3 bg-amber-50 rounded text-xs whitespace-pre-wrap">
                        {entry.analysis}
                      </div>
                    </details>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
