"use client"

import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Search, AlertTriangle, Clock, Heart, Thermometer, Activity, Brain } from "lucide-react"

const DATA = [
  { 
    symptom: "Fever", 
    possible: ["Flu", "COVID-19", "Malaria", "Common Cold", "Typhoid"],
    severity: "moderate",
    urgency: "low"
  },
  { 
    symptom: "Headache", 
    possible: ["Migraine", "Tension headache", "Dehydration", "Sinusitis"],
    severity: "mild",
    urgency: "low"
  },
  { 
    symptom: "Sore throat", 
    possible: ["Common Cold", "Pharyngitis", "Allergies", "Strep throat"],
    severity: "mild",
    urgency: "low"
  },
  { 
    symptom: "Cough", 
    possible: ["Bronchitis", "Asthma", "Allergies", "Pneumonia", "COVID-19"],
    severity: "moderate",
    urgency: "low"
  },
  { 
    symptom: "Fatigue", 
    possible: ["Anemia", "Hypothyroidism", "CFS", "Depression", "Diabetes"],
    severity: "moderate",
    urgency: "low"
  },
  { 
    symptom: "Nausea", 
    possible: ["Gastroenteritis", "Food Poisoning", "Migraine", "Pregnancy", "Ulcers"],
    severity: "mild",
    urgency: "low"
  },
  { 
    symptom: "Chest pain", 
    possible: ["GERD", "Anxiety", "Costochondritis", "Angina (seek care)"],
    severity: "severe",
    urgency: "high"
  },
  { 
    symptom: "Shortness of breath", 
    possible: ["Asthma", "COPD", "Pneumonia", "Heart failure (seek care)"],
    severity: "severe",
    urgency: "high"
  },
  { 
    symptom: "Rash", 
    possible: ["Allergic reaction", "Eczema", "Psoriasis", "Infection"],
    severity: "mild",
    urgency: "low"
  },
  { 
    symptom: "Back pain", 
    possible: ["Muscle strain", "Sciatica", "Herniated disc", "Osteoarthritis"],
    severity: "moderate",
    urgency: "low"
  },
  { 
    symptom: "Diarrhea", 
    possible: ["Gastroenteritis", "Food Poisoning", "IBS", "Medication side effect"],
    severity: "mild",
    urgency: "low"
  },
  { 
    symptom: "Constipation", 
    possible: ["Low fiber diet", "Dehydration", "Hypothyroidism", "IBS"],
    severity: "mild",
    urgency: "low"
  },
  { 
    symptom: "Dizziness", 
    possible: ["Vertigo", "Anemia", "Dehydration", "Low blood pressure"],
    severity: "moderate",
    urgency: "moderate"
  },
  { 
    symptom: "Abdominal pain", 
    possible: ["Gastritis", "Ulcers", "Appendicitis", "Gallstones"],
    severity: "moderate",
    urgency: "moderate"
  },
  { 
    symptom: "Joint pain", 
    possible: ["Osteoarthritis", "Rheumatoid arthritis", "Gout", "Injury"],
    severity: "moderate",
    urgency: "low"
  },
  { 
    symptom: "Runny nose", 
    possible: ["Common Cold", "Allergies", "Sinusitis"],
    severity: "mild",
    urgency: "low"
  },
  { 
    symptom: "Ear pain", 
    possible: ["Otitis media", "Swimmer's ear", "Eustachian dysfunction"],
    severity: "moderate",
    urgency: "low"
  },
  { 
    symptom: "Palpitations", 
    possible: ["Anxiety", "Arrhythmia", "Thyroid issues", "Caffeine"],
    severity: "moderate",
    urgency: "moderate"
  },
  { 
    symptom: "Leg swelling", 
    possible: ["Venous insufficiency", "Heart failure", "Kidney disease"],
    severity: "moderate",
    urgency: "moderate"
  },
  { 
    symptom: "Frequent urination", 
    possible: ["Diabetes", "UTI", "Diuretics", "Pregnancy"],
    severity: "mild",
    urgency: "low"
  },
]

const getSeverityColor = (severity) => {
  const colors = {
    mild: "bg-green-100 text-green-800 border-green-200",
    moderate: "bg-yellow-100 text-yellow-800 border-yellow-200",
    severe: "bg-red-100 text-red-800 border-red-200",
  }
  return colors[severity] || "bg-gray-100 text-gray-800 border-gray-200"
}

const getUrgencyIcon = (urgency) => {
  const icons = {
    low: Clock,
    moderate: Activity,
    high: AlertTriangle,
  }
  return icons[urgency] || Clock
}

const getUrgencyColor = (urgency) => {
  const colors = {
    low: "text-green-600",
    moderate: "text-yellow-600", 
    high: "text-red-600",
  }
  return colors[urgency] || "text-gray-600"
}

export default function SymptomsFinder() {
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(new Set())

  const results = useMemo(() => {
    const qq = q.trim().toLowerCase()
    if (!qq) return DATA
    return DATA.filter((d) => d.symptom.toLowerCase().includes(qq))
  }, [q])

  function toggle(symptom) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(symptom)) next.delete(symptom)
      else next.add(symptom)
      return next
    })
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (results.length > 0) {
        toggle(results[0].symptom)
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="icon-container">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Symptom Finder</h2>
            <p className="text-muted-foreground">Explore possible causes for your symptoms</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Type a symptom (e.g., Fever, Cough, Headache)..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 py-3 text-lg border-2 focus:border-blue-400 transition-all duration-200"
          />
        </div>
        
        {q && (
          <div className="text-center text-sm text-muted-foreground">
            Found {results.length} result{results.length !== 1 ? "s" : ""} for "{q}"
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((r) => {
          const isOpen = open.has(r.symptom)
          const UrgencyIcon = getUrgencyIcon(r.urgency)
          
          return (
            <Card
              key={r.symptom}
              className={cn(
                "smooth-colors group cursor-pointer transition-all duration-300 card-medical card-medical-hover",
                isOpen && "ring-2 ring-blue-400 ring-offset-2"
              )}
              onClick={() => toggle(r.symptom)}
              role="button"
              aria-expanded={isOpen}
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggle(r.symptom)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center text-white",
                      getSeverityColor(r.severity)
                    )}>
                      <span className="font-bold text-lg">
                        {r.symptom.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold">{r.symptom}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge 
                          variant="outline" 
                          className={cn("text-xs", getSeverityColor(r.severity))}
                        >
                          {r.severity}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <UrgencyIcon className={cn("w-4 h-4", getUrgencyColor(r.urgency))} />
                          <span className={cn("text-xs font-medium", getUrgencyColor(r.urgency))}>
                            {r.urgency} urgency
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                      isOpen ? "rotate-180 border-blue-400" : "border-gray-300"
                    )}>
                      <span className="text-xs">▼</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div
                  className={cn(
                    "border-l-4 pl-4 overflow-hidden transition-all duration-300",
                    "max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100",
                    isOpen && "max-h-96 opacity-100"
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-sm text-foreground">Possible Conditions:</span>
                    </div>
                    <ul className="space-y-2">
                      {r.possible.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                          <div>
                            <span className="text-sm text-foreground font-medium">{p}</span>
                            {p.includes("(seek care)") && (
                              <Badge variant="destructive" className="ml-2 text-xs">
                                <AlertTriangle className="w-3 h-3" />
                                Seek Care
                              </Badge>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                    
                    {r.urgency === "high" && (
                      <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <div className="text-sm">
                            <p className="font-semibold text-red-800">⚠️ High Urgency</p>
                            <p className="text-red-700 mt-1">
                              This symptom may require immediate medical attention. Please consult a healthcare professional promptly.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      
      {results.length === 0 && q && (
        <div className="text-center py-8">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No symptoms found matching "{q}"</p>
          <p className="text-sm text-muted-foreground mt-2">
            Try searching for common symptoms like "fever", "headache", or "cough"
          </p>
        </div>
      )}
    </div>
  )
}
