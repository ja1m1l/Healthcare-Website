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
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {DISEASES.map((d, idx) => {
        const isOpen = open.has(d.name)

        return (
          <Card
            key={d.name}
            className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm card-medical card-medical-hover cursor-pointer overflow-hidden"
            onClick={() => toggle(d.name)}
            role="button"
            aria-expanded={isOpen}
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggle(d.name)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">
                      {d.name.charAt(0)}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-semibold leading-tight">
                    {d.name}
                  </CardTitle>
                </div>
                <div className="flex-shrink-0">
                  <div className={`w-5 h-5 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg 
                      className="w-3 h-3 text-muted-foreground" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {d.info}
              </p>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  "max-h-0 opacity-0",
                  isOpen && "max-h-96 opacity-100"
                )}
              >
                <div className="pt-3 border-t border-border/50 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-foreground">Care recommendations</p>
                  </div>
                  <ul className="space-y-2 ml-7">
                    {d.care.map((c, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 mt-2 flex-shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
