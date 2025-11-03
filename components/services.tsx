"use client"

import Link from "next/link"
import { Card } from "@/components/mobile"
import { Wrench, Cpu, ShoppingBag, Zap, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Computer Repair",
    description: "Professional diagnosis and repair for all devices. Hardware and software expertise.",
    color: "from-blue-500/20 to-blue-600/10",
    href: "/services/repair",
  },
  {
    icon: Cpu,
    title: "Custom PC Building",
    description: "Build your perfect machine with expert guidance. Premium components assembled with precision.",
    color: "from-purple-500/20 to-purple-600/10",
    href: "/services/custom-pc",
  },
  {
    icon: ShoppingBag,
    title: "Premium Components",
    description: "High-quality parts and accessories. Competitive pricing with warranty protection.",
    color: "from-emerald-500/20 to-emerald-600/10",
    href: "/products",
  },
  {
    icon: Zap,
    title: "Data Recovery",
    description: "Recover lost data from damaged drives. Secure and confidential service.",
    color: "from-orange-500/20 to-orange-600/10",
    href: "/services/data-recovery",
  },
]

export function Services() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">Our Services</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for all your computer needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link key={index} href={service.href}>
                <Card className="group h-full p-6 sm:p-8 hover:shadow-lg hover:border-primary/50 transition-all duration-300 bg-card border-border/40 cursor-pointer">
                  <div className="space-y-4">
                    {/* Icon with gradient background */}
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-2">{service.description}</p>
                    </div>

                    <div className="pt-4 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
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
