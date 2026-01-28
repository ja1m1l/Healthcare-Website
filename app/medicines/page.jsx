"use client"

import MedicineList from "@/components/medicine-list"

export default function MedicinesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Medicines</h1>
      <MedicineList />
    </div>
  )
}
