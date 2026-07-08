"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

const BANKING_IMAGES = [
  "/banking-bg-1.png",
  "/banking-bg-2.png",
  "/banking-bg-3.png",
  "/banking-bg-4.png",
]

/**
 * Fixed full-page background that auto-slides through banking imagery.
 * Sits behind all homepage content with a dark overlay for readability.
 */
export function HomepageSlideshowBackground() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % BANKING_IMAGES.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      {/* Sliding image track */}
      <div
        className="flex h-full w-full transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {BANKING_IMAGES.map((image, i) => (
          <div key={i} className="relative h-full w-full shrink-0">
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              priority={i === 0}
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-background/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
    </div>
  )
}
