"use client"

import { motion } from "framer-motion"
import { Shield, Lock, CheckCircle2, TrendingUp, Building2, Globe } from "lucide-react"

const BankSecurityIcons = [
  { Icon: Shield, label: "Security", color: "text-yellow-600" },
  { Icon: Lock, label: "Encryption", color: "text-yellow-500" },
  { Icon: CheckCircle2, label: "Verified", color: "text-yellow-400" },
  { Icon: TrendingUp, label: "Growth", color: "text-yellow-600" },
  { Icon: Building2, label: "Banking", color: "text-yellow-500" },
  { Icon: Globe, label: "Global", color: "text-yellow-400" },
]

const floatingVariants = {
  initial: { y: 0, opacity: 0.6 },
  animate: (custom: number) => ({
    y: [-20, 20, -20],
    opacity: [0.6, 0.9, 0.6],
    transition: {
      duration: 4 + custom * 0.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
}

export function AnimatedBankBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-background via-background to-navy-light/20 pointer-events-none">
      {/* Animated diagonal lines background */}
      <motion.div
        className="absolute inset-0 opacity-25"
        initial={{ backgroundPosition: "0% 0%" }}
        animate={{ backgroundPosition: ["0% 0%", "-100% 100%", "0% 0%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(168, 153, 104, 0.08) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(168, 153, 104, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px, 80px 80px",
        }}
      />

      {/* Floating bank security icons */}
      <div className="absolute inset-0">
        {BankSecurityIcons.map((item, i) => {
          const xPositions = ["10%", "30%", "50%", "70%", "85%", "20%"]
          const yPositions = ["15%", "60%", "25%", "70%", "35%", "75%"]

          return (
            <motion.div
              key={i}
              custom={i}
              variants={floatingVariants}
              initial="initial"
              animate="animate"
              className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-yellow-100/15 to-yellow-200/8 backdrop-blur-sm border border-yellow-200/20 flex items-center justify-center"
              style={{
                left: xPositions[i],
                top: yPositions[i],
              }}
            >
              <item.Icon className={`w-8 h-8 ${item.color} opacity-60`} />
            </motion.div>
          )
        })}
      </div>

      {/* Glowing accent dots */}
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-yellow-400/40"
        style={{
          left: "15%",
          top: "20%",
        }}
        animate={{
          opacity: [0.3, 0.8, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-3 h-3 rounded-full bg-yellow-500/30"
        style={{
          right: "12%",
          bottom: "25%",
        }}
        animate={{
          opacity: [0.2, 0.7, 0.2],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      <motion.div
        className="absolute w-2 h-2 rounded-full bg-yellow-300/40"
        style={{
          left: "25%",
          bottom: "15%",
        }}
        animate={{
          opacity: [0.4, 0.9, 0.4],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </div>
  )
}
