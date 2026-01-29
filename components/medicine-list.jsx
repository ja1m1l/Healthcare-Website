"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Pill, Clock, Shield, Heart } from "lucide-react"

const MEDICINES = [
  {
    id: 1,
    name: "Paracetamol",
    desc: "Fever and mild pain reliever.",
    img: "/paracetamol-blister-pack-on-white-background.jpg",
    category: "Pain Relief",
    prescription: false,
    price: "25",
  },
  { 
    id: 2, 
    name: "Ibuprofen", 
    desc: "Anti-inflammatory and pain relief.", 
    img: "/ibuprofen-bottle-and-tablets.jpg",
    category: "Pain Relief",
    prescription: false,
    price: "45",
  },
  { 
    id: 3, 
    name: "Cetirizine", 
    desc: "Allergy relief antihistamine.", 
    img: "/cetirizine-antihistamine-pills.jpg",
    category: "Allergy",
    prescription: false,
    price: "120",
  },
  {
    id: 4,
    name: "Aspirin",
    desc: "Pain relief and anti-inflammatory.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aspirinwhite-BZj3xL8TRplfIobDeQO7BdaRf6jAfL.jpg",
    category: "Pain Relief",
    prescription: false,
    price: "15",
  },
  { 
    id: 5, 
    name: "Amoxicillin", 
    desc: "Antibiotic for bacterial infections.", 
    img: "/images/med-amoxicillin.jpg",
    category: "Antibiotic",
    prescription: true,
    price: "85",
  },
  { 
    id: 6, 
    name: "Omeprazole", 
    desc: "Reduces stomach acid (GERD).", 
    img: "/images/med-omeprazole.jpg",
    category: "Digestive",
    prescription: true,
    price: "120",
  },
  { 
    id: 7, 
    name: "Azithromycin", 
    desc: "Macrolide antibiotic.", 
    img: "/images/med-azithromycin.jpg",
    category: "Antibiotic",
    prescription: true,
    price: "150",
  },
  { 
    id: 8, 
    name: "Metformin", 
    desc: "Helps control blood sugar (T2D).", 
    img: "/images/med-metformin.jpg",
    category: "Diabetes",
    prescription: true,
    price: "60",
  },
  { 
    id: 9, 
    name: "Lisinopril", 
    desc: "ACE inhibitor for hypertension.", 
    img: "/images/med-lisinopril.jpg",
    category: "Heart",
    prescription: true,
    price: "75",
  },
  { 
    id: 10, 
    name: "Atorvastatin", 
    desc: "Lowers cholesterol.", 
    img: "/atorvastatin-blister-pack.jpg",
    category: "Heart",
    prescription: true,
    price: "180",
  },
  { 
    id: 11, 
    name: "Losartan", 
    desc: "ARB for high blood pressure.", 
    img: "/losartan-tablets.jpg",
    category: "Heart",
    prescription: true,
    price: "95",
  },
  { 
    id: 12, 
    name: "Amlodipine", 
    desc: "Calcium channel blocker.", 
    img: "/amlodipine-tablets.jpg",
    category: "Heart",
    prescription: true,
    price: "80",
  },
  { 
    id: 13, 
    name: "Levothyroxine", 
    desc: "Thyroid hormone.", 
    img: "/levothyroxine-bottle.jpg",
    category: "Hormone",
    prescription: true,
    price: "65",
  },
  { 
    id: 14, 
    name: "Montelukast", 
    desc: "Asthma/allergy control.", 
    img: "/montelukast-pack.jpg",
    category: "Respiratory",
    prescription: true,
    price: "220",
  },
  { 
    id: 15, 
    name: "Cetirizine Syrup", 
    desc: "Pediatric allergy relief.", 
    img: "/images/med-cetirizine-syrup.jpg",
    category: "Allergy",
    prescription: false,
    price: "95",
  },
  { 
    id: 16, 
    name: "Doxycycline", 
    desc: "Antibiotic for infections.", 
    img: "/doxycycline-capsules.jpg",
    category: "Antibiotic",
    prescription: true,
    price: "110",
  },
  { 
    id: 17, 
    name: "Prednisone", 
    desc: "Corticosteroid for inflammation.", 
    img: "/prednisone-bottle.jpg",
    category: "Steroid",
    prescription: true,
    price: "55",
  },
  { 
    id: 18, 
    name: "Insulin Glargine", 
    desc: "Basal insulin for diabetes.", 
    img: "/insulin-pen.jpg",
    category: "Diabetes",
    prescription: true,
    price: "650",
  },
  { 
    id: 19, 
    name: "Clopidogrel", 
    desc: "Antiplatelet agent.", 
    img: "/clopidogrel-blister.jpg",
    category: "Heart",
    prescription: true,
    price: "140",
  },
  { 
    id: 20, 
    name: "Furosemide", 
    desc: "Diuretic for edema.", 
    img: "/furosemide-tablets.jpg",
    category: "Heart",
    prescription: true,
    price: "35",
  },
  { 
    id: 21, 
    name: "Metoprolol", 
    desc: "Beta-blocker for BP.", 
    img: "/metoprolol-box.jpg",
    category: "Heart",
    prescription: true,
    price: "90",
  },
  { 
    id: 22, 
    name: "Warfarin", 
    desc: "Anticoagulant (monitor INR).", 
    img: "/warfarin-bottle.jpg",
    category: "Heart",
    prescription: true,
    price: "45",
  },
  { 
    id: 23, 
    name: "Cetirizine + Pseudoephedrine", 
    desc: "Allergy + decongestant.", 
    img: "/decongestant-combo.jpg",
    category: "Allergy",
    prescription: false,
    price: "85",
  },
  { 
    id: 24, 
    name: "Salbutamol Inhaler", 
    desc: "Relief for bronchospasm.", 
    img: "/salbutamol-inhaler.jpg",
    category: "Respiratory",
    prescription: true,
    price: "180",
  },
  { 
    id: 25, 
    name: "Calcium + Vitamin D3", 
    desc: "Bone health supplement.", 
    img: "/calcium-vitamin-d3.jpg",
    category: "Supplement",
    prescription: false,
    price: "125",
  },
]

const getCategoryColor = (category) => {
  const colors = {
    "Pain Relief": "bg-blue-100 text-blue-800",
    "Allergy": "bg-green-100 text-green-800",
    "Antibiotic": "bg-red-100 text-red-800",
    "Heart": "bg-pink-100 text-pink-800",
    "Diabetes": "bg-purple-100 text-purple-800",
    "Digestive": "bg-orange-100 text-orange-800",
    "Hormone": "bg-indigo-100 text-indigo-800",
    "Respiratory": "bg-cyan-100 text-cyan-800",
    "Steroid": "bg-yellow-100 text-yellow-800",
    "Supplement": "bg-lime-100 text-lime-800",
  }
  return colors[category] || "bg-gray-100 text-gray-800"
}

const getCategoryIcon = (category) => {
  const icons = {
    "Pain Relief": Pill,
    "Allergy": Heart,
    "Antibiotic": Shield,
    "Heart": Heart,
    "Diabetes": Clock,
    "Digestive": Pill,
    "Hormone": Clock,
    "Respiratory": Heart,
    "Steroid": Shield,
    "Supplement": Pill,
  }
  return icons[category] || Pill
}

export default function MedicineList() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Medicine Catalog</h2>
        <p className="text-muted-foreground">Browse our comprehensive collection of medications</p>
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MEDICINES.map((m) => {
          const IconComponent = getCategoryIcon(m.category)
          return (
            <Card 
              key={m.id} 
              className="overflow-hidden smooth-colors group hover:shadow-lg transition-all duration-300 card-medical card-medical-hover cursor-pointer"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold leading-tight">{m.name}</CardTitle>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${getCategoryColor(m.category)}`}
                    >
                      <IconComponent className="w-3 h-3 mr-1" />
                      {m.category}
                    </Badge>
                  </div>
                  {m.prescription && (
                    <Badge variant="outline" className="text-xs">
                      Rx
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center gap-2 mt-2">
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="relative w-full h-48 rounded-lg overflow-hidden bg-amber-50/30">
                  {m.img?.startsWith("http") ? (
                    <img 
                      src={m.img || "/placeholder.svg"} 
                      alt={m.name} 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                  ) : (
                    <Image
                      src={m.img || "/placeholder.svg?height=192&width=320&query=medicine"}
                      alt={m.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-2">{m.desc}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
