"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const MEDICINES = [
  {
    id: 1,
    name: "Paracetamol",
    desc: "Fever and mild pain reliever.",
    img: "/paracetamol-blister-pack-on-white-background.jpg",
  },
  { id: 2, name: "Ibuprofen", desc: "Anti-inflammatory and pain relief.", img: "/ibuprofen-bottle-and-tablets.jpg" },
  { id: 3, name: "Cetirizine", desc: "Allergy relief antihistamine.", img: "/cetirizine-antihistamine-pills.jpg" },
  {
    id: 4,
    name: "Aspirin",
    desc: "Pain relief and anti-inflammatory.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aspirinwhite-BZj3xL8TRplfIobDeQO7BdaRf6jAfL.jpg",
  },
  { id: 5, name: "Amoxicillin", desc: "Antibiotic for bacterial infections.", img: "/images/med-amoxicillin.jpg" },
  { id: 6, name: "Omeprazole", desc: "Reduces stomach acid (GERD).", img: "/images/med-omeprazole.jpg" },
  { id: 7, name: "Azithromycin", desc: "Macrolide antibiotic.", img: "/images/med-azithromycin.jpg" },
  { id: 8, name: "Metformin", desc: "Helps control blood sugar (T2D).", img: "/images/med-metformin.jpg" },
  { id: 9, name: "Lisinopril", desc: "ACE inhibitor for hypertension.", img: "/images/med-lisinopril.jpg" },
  // New additions (placeholders for demo)
  { id: 10, name: "Atorvastatin", desc: "Lowers cholesterol.", img: "/atorvastatin-blister-pack.jpg" },
  { id: 11, name: "Losartan", desc: "ARB for high blood pressure.", img: "/losartan-tablets.jpg" },
  { id: 12, name: "Amlodipine", desc: "Calcium channel blocker.", img: "/amlodipine-tablets.jpg" },
  { id: 13, name: "Levothyroxine", desc: "Thyroid hormone.", img: "/levothyroxine-bottle.jpg" },
  { id: 14, name: "Montelukast", desc: "Asthma/allergy control.", img: "/montelukast-pack.jpg" },
  { id: 15, name: "Cetirizine Syrup", desc: "Pediatric allergy relief.", img: "/images/med-cetirizine-syrup.jpg" },
  { id: 16, name: "Doxycycline", desc: "Antibiotic for infections.", img: "/doxycycline-capsules.jpg" },
  { id: 17, name: "Prednisone", desc: "Corticosteroid for inflammation.", img: "/prednisone-bottle.jpg" },
  { id: 18, name: "Insulin Glargine", desc: "Basal insulin for diabetes.", img: "/insulin-pen.jpg" },
  { id: 19, name: "Clopidogrel", desc: "Antiplatelet agent.", img: "/clopidogrel-blister.jpg" },
  { id: 20, name: "Furosemide", desc: "Diuretic for edema.", img: "/furosemide-tablets.jpg" },
  { id: 21, name: "Metoprolol", desc: "Beta-blocker for BP.", img: "/metoprolol-box.jpg" },
  { id: 22, name: "Warfarin", desc: "Anticoagulant (monitor INR).", img: "/warfarin-bottle.jpg" },
  { id: 23, name: "Cetirizine + Pseudoephedrine", desc: "Allergy + decongestant.", img: "/decongestant-combo.jpg" },
  { id: 24, name: "Salbutamol Inhaler", desc: "Relief for bronchospasm.", img: "/salbutamol-inhaler.jpg" },
  { id: 25, name: "Calcium + Vitamin D3", desc: "Bone health supplement.", img: "/calcium-vitamin-d3.jpg" },
]

export default function MedicineList() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {MEDICINES.map((m) => (
        <Card key={m.id} className="overflow-hidden smooth-colors group hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>{m.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-44 rounded-md overflow-hidden bg-secondary">
              {m.img?.startsWith("http") ? (
                <img src={m.img || "/placeholder.svg"} alt={m.name} className="h-full w-full object-cover" />
              ) : (
                <Image
                  src={m.img || "/placeholder.svg?height=176&width=320&query=medicine"}
                  alt={m.name}
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <div className="mt-2 overflow-hidden">
              <div className="max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300 text-sm text-muted-foreground">
                {m.desc}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
