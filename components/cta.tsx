"use client"

import Link from "next/link"
import { Button } from "@/components/mobile"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-primary via-primary to-secondary text-primary-foreground overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Ready to Get Started?</h2>
          <p className="text-base sm:text-lg opacity-95 max-w-2xl mx-auto">
            Book your repair appointment or start building your custom PC today. Fast, reliable, professional service.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-2">
          <Link href="/repair">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold gap-2 h-12 sm:h-13"
            >
              Book Repair
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/products">
            <Button
              size="lg"
              className="w-full sm:w-auto border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent font-semibold gap-2 h-12 sm:h-13"
            >
              Shop Products
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="pt-6 sm:pt-8 border-t border-primary-foreground/20">
          <p className="text-sm opacity-80">📞 Call us: (555) 123-4567</p>
        </div>
      </div>
    </section>
  )
}
