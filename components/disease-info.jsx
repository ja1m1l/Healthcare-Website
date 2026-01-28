"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const DISEASES = [
  {
    name: "Diabetes (Type 2)",
    info: "High blood sugar due to insulin resistance.",
    care: ["Monitor blood sugar", "Healthy diet", "Exercise", "Metformin"],
  },
  {
    name: "Hypertension",
    info: "High blood pressure; increases CV risk.",
    care: ["Reduce salt", "Manage stress", "Check BP", "Medications"],
  },
  { name: "Asthma", info: "Chronic airway inflammation.", care: ["Avoid triggers", "Inhalers", "Action plan"] },
  { name: "GERD", info: "Acid reflux causing heartburn.", care: ["Avoid late meals", "Elevate head", "PPIs"] },
  {
    name: "Anemia (Iron-deficiency)",
    info: "Low hemoglobin from iron deficiency.",
    care: ["Iron diet", "Supplement", "Treat cause"],
  },
  {
    name: "Migraine",
    info: "Recurrent headaches with triggers.",
    care: ["Identify triggers", "Acute/preventive therapy"],
  },
  {
    name: "Pneumonia",
    info: "Lung infection causing fever/cough.",
    care: ["Antibiotics if bacterial", "Fluids", "Rest"],
  },
  {
    name: "COVID-19",
    info: "Viral respiratory illness.",
    care: ["Isolation", "Supportive care", "Antivirals (criteria)"],
  },
  {
    name: "COPD",
    info: "Chronic obstructive pulmonary disease.",
    care: ["Stop smoking", "Inhalers", "Pulmonary rehab"],
  },
  { name: "Hypothyroidism", info: "Low thyroid hormone.", care: ["Levothyroxine", "TSH monitoring"] },
  { name: "Gastritis", info: "Stomach lining inflammation.", care: ["Avoid NSAIDs", "PPIs", "H. pylori testing"] },
  { name: "Peptic Ulcer", info: "Ulcer in stomach/duodenum.", care: ["Test/treat H. pylori", "PPIs", "Avoid NSAIDs"] },
  { name: "UTI", info: "Urinary tract infection.", care: ["Antibiotics", "Hydration", "Hygiene"] },
  { name: "Depression", info: "Persistent low mood/anhedonia.", care: ["Therapy", "SSRIs", "Lifestyle support"] },
  { name: "Anxiety Disorder", info: "Excessive worry & somatic symptoms.", care: ["CBT", "SSRIs", "Mindfulness"] },
  { name: "Osteoarthritis", info: "Degenerative joint disease.", care: ["Weight mgmt", "Exercise", "Analgesics"] },
  { name: "Rheumatoid Arthritis", info: "Autoimmune joint inflammation.", care: ["DMARDs", "Steroids", "PT"] },
  { name: "Psoriasis", info: "Chronic skin plaques.", care: ["Topicals", "Phototherapy", "Biologics"] },
  { name: "Eczema (AD)", info: "Itchy, inflamed skin.", care: ["Emollients", "Topical steroids", "Trigger control"] },
  {
    name: "Heart Failure",
    info: "Pump failure causing congestion.",
    care: ["Diuretics", "ACEi/ARB/ARNI", "Beta‑blockers"],
  },
]

export default function DiseaseInfo() {
  const [open, setOpen] = useState(new Set())

  function toggle(name) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {DISEASES.map((d, idx) => {
        const isOpen = open.has(d.name)
        const colors = [
          "border-blue-400/40 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 hover:shadow-lg hover:shadow-blue-500/20",
          "border-pink-400/40 bg-gradient-to-br from-pink-500/5 to-red-500/5 hover:shadow-lg hover:shadow-pink-500/20",
          "border-purple-400/40 bg-gradient-to-br from-purple-500/5 to-pink-500/5 hover:shadow-lg hover:shadow-purple-500/20",
          "border-green-400/40 bg-gradient-to-br from-green-500/5 to-emerald-500/5 hover:shadow-lg hover:shadow-green-500/20",
        ]
        const colorClass = colors[idx % colors.length]

        return (
          <Card
            key={d.name}
            className={`smooth-colors hover:shadow-md transition-all border-2 ${colorClass} group cursor-pointer`}
            onClick={() => toggle(d.name)}
            role="button"
            aria-expanded={isOpen}
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggle(d.name)}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{d.name}</span>
                <span className="text-xs text-muted-foreground">{isOpen ? "Hide" : "View"}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">{d.info}</p>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  "max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100",
                  isOpen && "max-h-40 opacity-100",
                )}
              >
                <p className="text-sm font-medium">Care tips:</p>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                  {d.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-muted-foreground"></p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
