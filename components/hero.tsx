"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/mobile"
import { Wrench, ShoppingCart, ArrowRight } from "lucide-react"

export function Hero() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  return (
    <section className="relative w-full h-screen min-h-[600px] sm:min-h-[700px] lg:min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/computer-repair-technician-working-on-laptop.png"
          alt="Professional computer repair technician"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={90}
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Main Headline */}
          <div className="space-y-4 sm:space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white text-balance">
              Expert Computer Repair & Solutions
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed text-balance max-w-xl mx-auto">
              Professional diagnostics, fast repairs, and quality solutions for all your tech needs. Same-day service
              available.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 sm:pt-6">
            <Link href="/repair">
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 sm:h-14 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl hover:shadow-2xl transition-all"
              >
                <Wrench className="h-5 w-5" />
                <span className="text-base sm:text-lg font-semibold">Schedule Repair</span>
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/products">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 sm:h-14 gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm transition-all"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="text-base sm:text-lg font-semibold">Browse Products</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-center justify-center">
          <div className="w-1 h-3 bg-white rounded-full" />
        </div>
      </div>
    </section>
  )
}
