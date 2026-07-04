"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/* A light card-surface band that sits on top of the navy canvas. */
export function SectionBand({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode
  tone?: "light" | "navy"
  className?: string
}) {
  return (
    <section
      className={cn(
        tone === "light" ? "bg-background" : "bg-navy-light/30",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">{children}</div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}
    >
      {eyebrow && (
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</span>
      )}
      <h2 className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-white/65">{description}</p>
      )}
    </motion.div>
  )
}

export type Feature = { icon: LucideIcon; title: string; body: string }

export function FeatureGrid({ features, columns = 3 }: { features: Feature[]; columns?: 2 | 3 }) {
  return (
    <div
      className={cn(
        "mt-12 grid grid-cols-1 gap-6",
        columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
      )}
    >
      {features.map((f, i) => (
        <motion.article
          key={f.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
          className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-institutional transition-transform hover:-translate-y-1"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
            <f.icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-base font-bold text-card-foreground">{f.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
        </motion.article>
      ))}
    </div>
  )
}

// Icon name to component mapping for serializable feature lists
import * as Icons from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  Radar: Icons.Radar,
  Activity: Icons.Activity,
  Bell: Icons.Bell,
  SlidersHorizontal: Icons.SlidersHorizontal,
  BarChart3: Icons.BarChart3,
  AlertTriangle: Icons.AlertTriangle,
  ShieldAlert: Icons.ShieldAlert,
  FileBarChart: Icons.FileBarChart,
  Lock: Icons.Lock,
  CheckCircle2: Icons.CheckCircle2,
  DollarSign: Icons.DollarSign,
  Users: Icons.Users,
  ScanFace: Icons.ScanFace,
  Video: Icons.Video,
  Fingerprint: Icons.Fingerprint,
  FileCheck2: Icons.FileCheck2,
  Globe2: Icons.Globe2,
  ShieldCheck: Icons.ShieldCheck,
  Building2: Icons.Building2,
  Network: Icons.Network,
  GaugeCircle: Icons.GaugeCircle,
  Workflow: Icons.Workflow,
  FileSearch: Icons.FileSearch,
  Shield: Icons.Shield,
  TrendingUp: Icons.TrendingUp,
  Zap: Icons.Zap,
}

export type FeatureWithNames = { iconName: string; title: string; body: string }

export function FeatureGridWithNames({ features, columns = 3 }: { features: FeatureWithNames[]; columns?: 2 | 3 }) {
  return (
    <div
      className={cn(
        "mt-12 grid grid-cols-1 gap-6",
        columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
      )}
    >
      {features.map((f, i) => {
        const IconComponent = iconMap[f.iconName]
        return (
          <motion.article
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
            className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-institutional transition-transform hover:-translate-y-1"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
              {IconComponent && <IconComponent className="h-5 w-5" aria-hidden="true" />}
            </span>
            <h3 className="mt-5 text-base font-bold text-card-foreground">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
          </motion.article>
        )
      })}
    </div>
  )
}

/* Numbered process list, e.g. onboarding phases */
export function ProcessSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="flex flex-col bg-navy p-6"
        >
          <span className="text-3xl font-extrabold text-gold/40">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-sm font-bold uppercase tracking-wide text-white">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
        </motion.li>
      ))}
    </ol>
  )
}

/* Stat strip */
export function StatStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="mt-12 grid grid-cols-2 gap-6 rounded-xl border border-gold/25 bg-navy-light/50 p-8 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <p className="text-gold-metallic text-3xl font-extrabold sm:text-4xl">{s.value}</p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-white/60">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

/* Two-column prose block for legal/editorial content */
export function ProseBlock({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-white/70 [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-white [&_a]:text-gold [&_a:hover]:underline [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
      {children}
    </div>
  )
}
