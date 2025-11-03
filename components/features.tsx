"use client"

import { Card } from "@/components/mobile"
import { CheckCircle2, Clock, Shield, Users } from "lucide-react"

const features = [
  {
    icon: CheckCircle2,
    title: "Expert Technicians",
    description: "Certified professionals with years of expertise in computer repair and custom builds.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Most repairs completed within 24 hours. Express service available for urgent needs.",
  },
  {
    icon: Shield,
    title: "Warranty Protected",
    description: "All repairs backed by comprehensive warranty coverage for your peace of mind.",
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Round-the-clock support via chat, phone, and email for all your questions.",
  },
]

export function Features() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-secondary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">Why Choose Us</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry expertise with unmatched service quality and customer satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-6 sm:p-8 border-border/40 bg-card hover:shadow-md hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/15 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
