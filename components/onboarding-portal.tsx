"use client"

import { useState } from "react"
import { HeroPanel } from "@/components/hero-panel"
import { BankSelector } from "@/components/bank-selector"
import { DataPipeline } from "@/components/data-pipeline"

export function OnboardingPortal() {
  const [selectedBank, setSelectedBank] = useState<string | null>(null)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Hero + live dashboard split */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <HeroPanel />
        <DataPipeline started />
      </div>

      {/* Bank selection preview */}
      <div className="mt-12 lg:mt-16">
        <BankSelector selectedBank={selectedBank} onSelect={setSelectedBank} />
      </div>
    </div>
  )
}
