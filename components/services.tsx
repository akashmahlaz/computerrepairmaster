"use client"

import Link from "next/link"
import { Card } from "@/components/mobile"
import { Wrench, Cpu, ShoppingBag, Monitor, Database, Shield, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Computer Repair",
    description:
      "Hardware diagnostics and repairs for laptops and desktops. Expert technicians ready to solve any issue.",
    features: ["Fast diagnosis", "Same-day service"],
    color: "from-blue-500/20 to-blue-600/10",
    href: "/services/repair",
  },
  {
    icon: Cpu,
    title: "Custom PC Building",
    description: "Build your dream machine with premium components. Expert assembly and testing included.",
    features: ["Expert guidance", "Premium parts"],
    color: "from-purple-500/20 to-purple-600/10",
    href: "/services/custom-pc",
  },
  {
    icon: ShoppingBag,
    title: "Premium Components",
    description: "High-quality parts and accessories. Competitive pricing with comprehensive warranty.",
    features: ["Warranty support", "Best prices"],
    color: "from-emerald-500/20 to-emerald-600/10",
    href: "/products",
  },
  {
    icon: Database,
    title: "Data Recovery",
    description: "Recover lost data from damaged drives. Secure and confidential recovery service.",
    features: ["Secure recovery", "100% confidential"],
    color: "from-orange-500/20 to-orange-600/10",
    href: "/services/data-recovery",
  },
  {
    icon: Monitor,
    title: "System Optimization",
    description: "Speed up your device and improve performance. Complete system cleanup and tuning.",
    features: ["Performance boost", "Malware removal"],
    color: "from-pink-500/20 to-pink-600/10",
    href: "/services/optimization",
  },
  {
    icon: Shield,
    title: "Network Security",
    description: "Protect your systems with advanced security solutions. Professional installation and support.",
    features: ["Real-time protection", "Expert support"],
    color: "from-red-500/20 to-red-600/10",
    href: "/services/security",
  },
]

export function Services() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">Our Services</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive tech solutions tailored to your needs. From repairs to custom builds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link key={index} href={service.href} className="group">
                <Card className="h-full p-6 sm:p-8 hover:shadow-xl hover:border-primary/50 hover:bg-card/80 transition-all duration-300 bg-card/60 border-border/40 cursor-pointer backdrop-blur-sm">
                  <div className="space-y-5">
                    {/* Icon with gradient background - improved sizing */}
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                    </div>

                    {/* Service title and description */}
                    <div>
                      <h3 className="font-bold text-lg sm:text-xl text-foreground group-hover:text-primary transition-colors mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Features list */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {service.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="text-xs sm:text-sm px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Learn More link */}
                    <div className="pt-2 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-sm font-semibold">Learn More</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
