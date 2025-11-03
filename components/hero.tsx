"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button, Badge } from "@/components/mobile"
import { useCartStore } from "@/store/cart"
import { ArrowRight, ShoppingCart, Wrench, ShieldCheck, Camera, Landmark, type LucideIcon } from "lucide-react"

type Slide =
  | {
      id: string
      type: "image"
      title: string
      description: string
      href: string
      image: string
    }
  | {
      id: string
      type: "service"
      title: string
      description: string
      href: string
      icon: LucideIcon
      accent: string
      image?: string
    }
  | {
      id: string
      type: "product"
      title: string
      description: string
      href: string
      image?: string
      price: number
      brand: string
    }

interface ProductResponse {
  _id: string
  name: string
  slug: string
  brand: string
  price: number
  images: string[]
}

const defaultSlide: Slide = {
  id: "repair-highlight",
  type: "image",
  title: "Expert Computer Repair",
  description: "Professional diagnostics and board-level repairs by certified technicians. Same-day service available.",
  href: "/repair",
  image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&auto=format&fit=crop&q=80",
}

const serviceSlides: Slide[] = [
  {
    id: "service-cctv",
    type: "service",
    title: "CCTV Camera Setup",
    description: "Professional surveillance installation and monitoring support.",
    href: "/services/cctv",
    icon: Camera,
    accent: "text-blue-500",
  },
  {
    id: "service-csc",
    type: "service",
    title: "Digital Services",
    description: "Complete digital solutions for your business needs.",
    href: "/services/csc",
    icon: Landmark,
    accent: "text-emerald-500",
  },
]

const shuffle = <T,>(items: T[]) => {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function Hero() {
  const [slides, setSlides] = useState<Slide[]>([defaultSlide, ...serviceSlides])
  const [activeSlide, setActiveSlide] = useState(0)
  const { addItem } = useCartStore()

  useEffect(() => {
    let isMounted = true

    const fetchFeatured = async () => {
      try {
        const response = await fetch("/api/products?featured=true&limit=3&status=active")
        if (!response.ok) return

        const data = await response.json()
        const products: ProductResponse[] = data?.products ?? []
        if (!isMounted || products.length === 0) return

        const productSlides: Slide[] = products.map((product) => ({
          id: `product-${product._id}`,
          type: "product",
          title: product.name,
          description: `${product.brand} • Featured pick`,
          href: `/products/${product.slug}`,
          image: product.images?.[0],
          price: product.price,
          brand: product.brand,
        }))

        setSlides([defaultSlide, ...shuffle([...serviceSlides, ...productSlides])])
      } catch (error) {
        console.error("Failed to load featured products", error)
      }
    }

    fetchFeatured()
    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (slides.length <= 1) return
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => window.clearInterval(interval)
  }, [slides])

  const currentSlide = useMemo(() => slides[activeSlide] ?? defaultSlide, [slides, activeSlide])

  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-20 lg:pb-24 bg-gradient-to-b from-background via-background to-secondary/5 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-72 h-72 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/8 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-auto lg:min-h-[70vh]">
          {/* Content Section - Shows second on mobile, first on desktop */}
          <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <Badge
                variant="secondary"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-secondary/15 text-secondary border-0"
              >
                <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4" />
                Certified Professional Service
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                Your Trusted Tech Partner
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                Expert computer repairs, custom builds, and digital solutions. We keep your technology running smoothly
                with professional expertise and genuine care.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/repair" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-12 sm:h-13 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
                >
                  <Wrench className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>Schedule Repair</span>
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </Link>
              <Link href="/products" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 sm:h-13 gap-2 border-primary/40 hover:bg-primary/5 bg-transparent"
                >
                  <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>Browse Products</span>
                </Button>
              </Link>
            </div>

            {/* Stats Grid - Improved mobile spacing */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4">
              {[
                { label: "Happy Clients", value: "2K+" },
                { label: "Rating", value: "4.9⭐" },
                { label: "Turnaround", value: "Same Day" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm p-3 sm:p-4 text-center hover:shadow-md transition-all"
                >
                  <div className="text-lg sm:text-2xl font-bold text-primary">{stat.value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-72 sm:h-96 lg:h-[550px] order-1 lg:order-2">
            <div className="relative h-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl border border-border/40 bg-gradient-to-br from-card via-background to-card backdrop-blur-xl group">
              {/* Image Slide */}
              {currentSlide.type === "image" && (
                <Link href={currentSlide.href} className="block h-full group">
                  <div className="relative h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl">
                    <Image
                      src={currentSlide.image || "/placeholder.svg"}
                      alt={currentSlide.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                      <div className="rounded-xl sm:rounded-2xl bg-black/50 backdrop-blur-md p-4 sm:p-6 border border-white/10 shadow-xl">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{currentSlide.title}</h3>
                        <p className="text-sm sm:text-base text-white/90 mb-4">{currentSlide.description}</p>
                        <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                          Book Now <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Service Slide */}
              {currentSlide.type === "service" && (
                <Link href={currentSlide.href} className="block h-full group">
                  <div className="relative h-full w-full bg-gradient-to-br from-primary/15 to-secondary/15 flex flex-col items-center justify-center p-6 sm:p-8">
                    <div
                      className={`h-16 w-16 sm:h-20 sm:w-20 mb-4 sm:mb-6 rounded-2xl bg-primary/20 flex items-center justify-center ${currentSlide.accent} transition-transform group-hover:scale-110`}
                    >
                      <currentSlide.icon className="h-8 w-8 sm:h-10 sm:w-10" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-center mb-3">{currentSlide.title}</h3>
                    <p className="text-base sm:text-lg text-muted-foreground text-center max-w-sm">
                      {currentSlide.description}
                    </p>
                  </div>
                </Link>
              )}

              {/* Product Slide */}
              {currentSlide.type === "product" && (
                <div className="h-full flex flex-col">
                  <Link href={currentSlide.href} className="flex-1 relative group overflow-hidden">
                    {currentSlide.image ? (
                      <Image
                        src={currentSlide.image || "/placeholder.svg"}
                        alt={currentSlide.title}
                        fill
                        className="object-contain p-4 sm:p-6 transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-5xl sm:text-6xl opacity-20">
                        🖥️
                      </div>
                    )}
                  </Link>

                  <div className="bg-gradient-to-t from-background to-background/80 p-4 sm:p-6 space-y-3">
                    <div>
                      <Badge variant="outline" className="text-xs mb-2">
                        {currentSlide.brand}
                      </Badge>
                      <h3 className="text-lg sm:text-xl font-bold line-clamp-2">{currentSlide.title}</h3>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl sm:text-3xl font-bold text-primary">
                        ₹{Math.floor(currentSlide.price).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <Button
                      className="w-full h-10 sm:h-12 gap-2"
                      onClick={(e) => {
                        e.preventDefault()
                        addItem(
                          {
                            id: currentSlide.id,
                            name: currentSlide.title,
                            price: currentSlide.price,
                            image: currentSlide.image,
                            brand: currentSlide.brand,
                            category: "product",
                          },
                          1,
                        )
                      }}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Indicators */}
            {slides.length > 1 && (
              <div className="absolute -bottom-14 sm:-bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/80 backdrop-blur-lg px-4 py-2 rounded-full border border-border/50 shadow-lg">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === activeSlide
                        ? "w-6 sm:w-8 h-2 bg-primary shadow-lg"
                        : "w-2 h-2 bg-muted hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Show slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
