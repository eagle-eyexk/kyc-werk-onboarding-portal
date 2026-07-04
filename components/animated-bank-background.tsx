"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Shield, Lock, CheckCircle2, TrendingUp, Building2, Globe } from "lucide-react"
import { ANIMATED_BANK_LOGOS } from "@/lib/bank-logos-data"

const BANKING_IMAGES = [
  "/banking-bg-1.png",
  "/banking-bg-2.png",
  "/banking-bg-3.png",
  "/banking-bg-4.png",
]

const BankSecurityIcons = [
  { Icon: Shield, label: "Security", color: "text-blue-400" },
  { Icon: Lock, label: "Encryption", color: "text-blue-300" },
  { Icon: CheckCircle2, label: "Verified", color: "text-blue-200" },
  { Icon: TrendingUp, label: "Growth", color: "text-blue-400" },
  { Icon: Building2, label: "Banking", color: "text-blue-300" },
  { Icon: Globe, label: "Global", color: "text-blue-200" },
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

const bankLogoVariants = {
  initial: { y: 0, x: 0, opacity: 0.5, rotate: 0 },
  animate: (custom: number) => ({
    y: [-40, 40, -40],
    x: [-20, 20, -20],
    opacity: [0.5, 0.8, 0.5],
    rotate: [0, 360, 0],
    transition: {
      duration: 6 + custom * 0.7,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
}

export function AnimatedBankBackground() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % BANKING_IMAGES.length)
    }, 6000) // Change image every 6 seconds
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-background via-background to-navy-light/20 pointer-events-none">
      {/* Rotating Banking Images Background */}
      <div className="absolute inset-0 opacity-15">
        {BANKING_IMAGES.map((image, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentImageIndex === i ? 1 : 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={image}
              alt="Banking background"
              fill
              className="object-cover"
              priority={i === 0}
            />
          </motion.div>
        ))}
      </div>

      {/* Animated diagonal lines background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        initial={{ backgroundPosition: "0% 0%" }}
        animate={{ backgroundPosition: ["0% 0%", "-100% 100%", "0% 0%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(111, 163, 200, 0.08) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(111, 163, 200, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px, 80px 80px",
        }}
      />

      {/* Floating bank logos - random selection */}
      <div className="absolute inset-0">
        {ANIMATED_BANK_LOGOS.slice(0, 5).map((bank, i) => {
          const xPositions = ["8%", "42%", "75%", "18%", "62%"]
          const yPositions = ["22%", "65%", "18%", "78%", "40%"]

          return (
            <motion.div
              key={`bank-${i}`}
              custom={i}
              variants={bankLogoVariants}
              initial="initial"
              animate="animate"
              className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-amber-100/20 to-amber-200/10 backdrop-blur-sm border border-amber-300/25 flex flex-col items-center justify-center shadow-lg"
              style={{
                left: xPositions[i],
                top: yPositions[i],
              }}
            >
              <div className={`text-xs font-bold text-white opacity-80 ${bank.color}`}>
                {bank.initials}
              </div>
              <p className="text-xs text-white/60 font-semibold text-center leading-tight px-1 mt-1">
                {bank.name.split(" ")[0]}
              </p>
            </motion.div>
          )
        })}
      </div>

      {/* Floating bank security icons */}
      <div className="absolute inset-0">
        {BankSecurityIcons.map((item, i) => {
          const xPositions = ["10%", "30%", "50%", "70%", "85%", "20%"]
          const yPositions = ["15%", "60%", "25%", "70%", "35%", "75%"]

          return (
            <motion.div
              key={`icon-${i}`}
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
