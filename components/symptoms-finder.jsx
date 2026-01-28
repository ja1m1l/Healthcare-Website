"use client"

import { useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const DATA = [
  { symptom: "Fever", possible: ["Flu", "COVID-19", "Malaria", "Common Cold", "Typhoid"] },
  { symptom: "Headache", possible: ["Migraine", "Tension headache", "Dehydration", "Sinusitis"] },
  { symptom: "Sore throat", possible: ["Common Cold", "Pharyngitis", "Allergies", "Strep throat"] },
  { symptom: "Cough", possible: ["Bronchitis", "Asthma", "Allergies", "Pneumonia", "COVID-19"] },
  { symptom: "Fatigue", possible: ["Anemia", "Hypothyroidism", "CFS", "Depression", "Diabetes"] },
  { symptom: "Nausea", possible: ["Gastroenteritis", "Food Poisoning", "Migraine", "Pregnancy", "Ulcers"] },
  { symptom: "Chest pain", possible: ["GERD", "Anxiety", "Costochondritis", "Angina (seek care)"] },
  { symptom: "Shortness of breath", possible: ["Asthma", "COPD", "Pneumonia", "Heart failure (seek care)"] },
  { symptom: "Rash", possible: ["Allergic reaction", "Eczema", "Psoriasis", "Infection"] },
  { symptom: "Back pain", possible: ["Muscle strain", "Sciatica", "Herniated disc", "Osteoarthritis"] },
  { symptom: "Diarrhea", possible: ["Gastroenteritis", "Food Poisoning", "IBS", "Medication side effect"] },
  { symptom: "Constipation", possible: ["Low fiber diet", "Dehydration", "Hypothyroidism", "IBS"] },
  { symptom: "Dizziness", possible: ["Vertigo", "Anemia", "Dehydration", "Low blood pressure"] },
  { symptom: "Abdominal pain", possible: ["Gastritis", "Ulcers", "Appendicitis", "Gallstones"] },
  { symptom: "Joint pain", possible: ["Osteoarthritis", "Rheumatoid arthritis", "Gout", "Injury"] },
  { symptom: "Runny nose", possible: ["Common Cold", "Allergies", "Sinusitis"] },
  { symptom: "Ear pain", possible: ["Otitis media", "Swimmer's ear", "Eustachian dysfunction"] },
  { symptom: "Palpitations", possible: ["Anxiety", "Arrhythmia", "Thyroid issues", "Caffeine"] },
  { symptom: "Leg swelling", possible: ["Venous insufficiency", "Heart failure", "Kidney disease"] },
  { symptom: "Frequent urination", possible: ["Diabetes", "UTI", "Diuretics", "Pregnancy"] },
]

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

  return (
    <div className="space-y-4">
      <Input
        placeholder="Type a symptom (e.g., Fever, Cough)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="max-w-md"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {results.map((r) => {
          const isOpen = open.has(r.symptom)
          return (
            <Card
              key={r.symptom}
              className="smooth-colors hover:shadow-md transition-shadow group cursor-pointer"
              onClick={() => toggle(r.symptom)}
              role="button"
              aria-expanded={isOpen}
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggle(r.symptom)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{r.symptom}</span>
                  <span className="text-xs text-muted-foreground">{isOpen ? "Hide" : "View"}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={cn(
                    "border-l pl-4 overflow-hidden transition-all duration-300",
                    "max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100",
                    isOpen && "max-h-40 opacity-100",
                  )}
                >
                  <ul className="list-disc text-sm text-muted-foreground space-y-1">
                    {r.possible.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
