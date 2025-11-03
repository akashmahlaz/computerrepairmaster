"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button, Badge } from "@/components/mobile"
import { useCartStore } from "@/store/cart"
import { ArrowRight, ShoppingCart, Wrench, ShieldCheck, Camera, Landmark, type LucideIcon, Eye } from "lucide-react"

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
  const [spotlightId, setSpotlightId] = useState(slides[0]?.id || "repair-highlight")
  const { addItem } = useCartStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const fetchFeatured = async () => {
      try {
        const response = await fetch("/api/products?featured=true&limit=3&status=active")
        if (!response.ok) return

        const data = await response.json()
        const products: ProductResponse[] = data?.products ?? []
        if (!isMounted || products.length === 0) {
          setIsLoading(false)
          return
        }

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

        const allSlides = [defaultSlide, ...shuffle([...serviceSlides, ...productSlides])]
        setSlides(allSlides)
        setSpotlightId(allSlides[0]?.id || "repair-highlight")
        setIsLoading(false)
      } catch (error) {
        console.error("Failed to load featured products", error)
        setIsLoading(false)
      }
    }

    fetchFeatured()
    return () => {
      isMounted = false
    }
  }, [])

  const spotlightSlide = useMemo(
    () => slides.find((s) => s.id === spotlightId) ?? slides[0] ?? defaultSlide,
    [slides, spotlightId],
  )

  const gridItems = useMemo(() => slides.filter((s) => s.id !== spotlightId), [slides, spotlightId])

  const heroServices = [
    { icon: Wrench, label: "Fast Repair" },
    { icon: ShieldCheck, label: "Expert Support" },
    { icon: Camera, label: "CCTV Setup" },
  ]

  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-20 lg:pb-24 bg-gradient-to-b from-background via-background to-secondary/5 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-72 h-72 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/8 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-auto lg:min-h-[70vh]">
          {/* Content Section */}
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

            <div className="grid grid-cols-3 gap-2 sm:gap-3 py-4">
              {heroServices.map((service, idx) => {
                const Icon = service.icon
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center p-3 sm:p-4 rounded-lg bg-card/50 border border-border/40 hover:border-primary/50 transition-all"
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary mb-2" />
                    <span className="text-xs sm:text-sm font-semibold text-foreground">{service.label}</span>
                  </div>
                )
              })}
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

            {/* Stats Grid */}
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

          <div className="relative order-1 lg:order-2">
            <div className="space-y-4">
              {/* Large Spotlight Card */}
              <div className="relative h-72 sm:h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-border/40 group bg-background">
                {isLoading ? (
                  <div className="h-full w-full flex items-center justify-center bg-card">
                    <div className="animate-pulse text-muted-foreground">Loading...</div>
                  </div>
                ) : spotlightSlide.type === "image" ? (
                  <Link href={spotlightSlide.href} className="block h-full">
                    <div className="relative h-full w-full">
                      <Image
                        src={spotlightSlide.image || "/placeholder.svg"}
                        alt={spotlightSlide.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                        <div className="rounded-xl sm:rounded-2xl bg-black/40 backdrop-blur-md p-4 sm:p-6 border border-white/10">
                          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{spotlightSlide.title}</h3>
                          <p className="text-sm sm:text-base text-white/90 mb-4 line-clamp-2">
                            {spotlightSlide.description}
                          </p>
                          <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                            Learn More <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ) : spotlightSlide.type === "service" ? (
                  <Link href={spotlightSlide.href} className="block h-full">
                    <div className="relative h-full w-full bg-gradient-to-br from-primary/10 via-secondary/5 to-background flex flex-col items-center justify-center p-6 sm:p-8">
                      <div
                        className={`h-20 w-20 sm:h-24 sm:w-24 mb-6 sm:mb-8 rounded-2xl bg-primary/20 flex items-center justify-center ${spotlightSlide.accent} transition-transform group-hover:scale-110`}
                      >
                        <spotlightSlide.icon className="h-10 w-10 sm:h-12 sm:w-12" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-center mb-4">{spotlightSlide.title}</h3>
                      <p className="text-base sm:text-lg text-muted-foreground text-center max-w-sm leading-relaxed">
                        {spotlightSlide.description}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div className="h-full flex flex-col bg-background">
                    <Link
                      href={spotlightSlide.href}
                      className="flex-1 relative group overflow-hidden bg-gradient-to-br from-card to-card/50 flex items-center justify-center"
                    >
                      {spotlightSlide.image ? (
                        <Image
                          src={spotlightSlide.image || "/placeholder.svg"}
                          alt={spotlightSlide.title}
                          fill
                          className="object-contain p-6 sm:p-8 transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      ) : (
                        <div className="text-6xl sm:text-7xl opacity-20">🖥️</div>
                      )}
                    </Link>
                    <div className="bg-gradient-to-t from-background to-background/80 p-4 sm:p-6 space-y-3 border-t border-border/40">
                      <div>
                        <Badge variant="outline" className="text-xs mb-2">
                          {spotlightSlide.brand}
                        </Badge>
                        <h3 className="text-lg sm:text-xl font-bold line-clamp-2">{spotlightSlide.title}</h3>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl sm:text-3xl font-bold text-primary">
                          ₹{Math.floor(spotlightSlide.price).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <Button
                        className="w-full h-10 sm:h-12 gap-2"
                        onClick={(e) => {
                          e.preventDefault()
                          addItem(
                            {
                              id: spotlightSlide.id,
                              name: spotlightSlide.title,
                              price: spotlightSlide.price,
                              image: spotlightSlide.image,
                              brand: spotlightSlide.brand,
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

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 auto-rows-max">
                {gridItems.map((slide) => (
                  <button
                    key={slide.id}
                    onClick={() => setSpotlightId(slide.id)}
                    className="group relative aspect-square rounded-lg sm:rounded-xl overflow-hidden border-2 border-border/40 hover:border-primary/60 transition-all duration-300 bg-card/50 cursor-pointer hover:shadow-lg"
                  >
                    {/* Image Container */}
                    <div className="absolute inset-0 bg-gradient-to-br from-card to-card/50">
                      {slide.type === "image" && (
                        <Image
                          src={slide.image || "/placeholder.svg"}
                          alt={slide.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                      )}
                      {slide.type === "service" && (
                        <div className="h-full w-full flex items-center justify-center">
                          <div
                            className={`${slide.accent} text-2xl sm:text-3xl transition-transform group-hover:scale-125`}
                          >
                            <slide.icon className="h-8 w-8 sm:h-10 sm:w-10" />
                          </div>
                        </div>
                      )}
                      {slide.type === "product" && slide.image && (
                        <Image
                          src={slide.image || "/placeholder.svg"}
                          alt={slide.title}
                          fill
                          className="object-contain p-3 transition-transform duration-300 group-hover:scale-110"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                      )}
                      {slide.type === "product" && !slide.image && (
                        <div className="h-full w-full flex items-center justify-center text-4xl opacity-20">🖥️</div>
                      )}
                    </div>

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <Eye className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                      <span className="text-sm sm:text-base font-semibold text-white">View</span>
                    </div>

                    {/* Selected indicator */}
                    {spotlightId === slide.id && (
                      <div className="absolute inset-0 border-2 sm:border-3 border-primary rounded-lg sm:rounded-xl" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
