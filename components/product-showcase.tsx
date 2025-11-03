"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Star, ShoppingCart, Heart, Eye, ArrowRight, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useCartStore } from "@/store/cart"
import { toast } from "sonner"

interface Product {
  _id: string
  name: string
  slug: string
  brand: string
  category: string
  price: number
  comparePrice?: number
  images: string[]
  rating?: number
  reviewCount?: number
  stock: number
  features?: string[]
  featured: boolean
}

const brandLogos = {
  Apple: "🍎",
  Dell: "💻",
  HP: "🖥️",
  Lenovo: "⚡",
  ASUS: "🎮",
  MSI: "🔥",
  Acer: "🌟",
  Microsoft: "🪟",
}

export function ProductShowcase() {
  const { addItem } = useCartStore()
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch("/api/products?featured=true&limit=8&status=active")
      const data = await response.json()

      if (response.ok) {
        setFeaturedProducts(data.products)
      }
    } catch (error) {
      console.error("Error fetching featured products:", error)
      toast.error("Failed to load products. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "/placeholder.jpg",
      brand: product.brand,
      category: product.category,
    })
    toast.success(`${product.name} added to cart!`)
  }

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const newWishlist = new Set(prev)
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId)
        toast.info("Removed from wishlist")
      } else {
        newWishlist.add(productId)
        toast.success("Added to wishlist")
      }
      return newWishlist
    })
  }

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <p className="text-lg text-muted-foreground">Loading amazing products...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-1.5 text-sm font-medium inline-flex items-center gap-2 border-primary/50 bg-primary/5"
          >
            <TrendingUp className="w-4 h-4" />
            Trending Now
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">Featured Products</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Handpicked tech essentials. Premium quality with expert support and warranty included.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-16">
          {featuredProducts.map((product) => (
            <Card
              key={product._id}
              className="group overflow-hidden border border-border/60 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 bg-card/80 backdrop-blur-sm flex flex-col"
            >
              {/* Product Image Container */}
              <div className="relative aspect-square bg-gradient-to-br from-secondary/20 to-secondary/5 overflow-hidden flex-shrink-0 border-b border-border/40">
                {product.images[0] ? (
                  <img
                    src={product.images[0] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl sm:text-6xl opacity-25">
                    {brandLogos[product.brand as keyof typeof brandLogos] || "🖥️"}
                  </div>
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                {/* Badges */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
                  {product.comparePrice && product.comparePrice > product.price && (
                    <Badge className="bg-red-500 hover:bg-red-600 text-white shadow-lg">
                      Save {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}%
                    </Badge>
                  )}
                  {product.stock <= 5 && product.stock > 0 && (
                    <Badge variant="secondary" className="ml-auto bg-orange-500/90 text-white text-xs">
                      Only {product.stock} left
                    </Badge>
                  )}
                  {product.stock === 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      Out of Stock
                    </Badge>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <Button
                    size="sm"
                    className="h-9 w-9 p-0 shadow-lg bg-white/90 hover:bg-white text-foreground rounded-full"
                    onClick={() => toggleWishlist(product._id)}
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        wishlist.has(product._id) ? "fill-red-500 text-red-500" : ""
                      }`}
                    />
                  </Button>
                  <Button
                    size="sm"
                    className="h-9 w-9 p-0 shadow-lg bg-white/90 hover:bg-white text-foreground rounded-full"
                    asChild
                  >
                    <Link href={`/products/${product.slug}`}>
                      <Eye className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Product Content */}
              <CardContent className="p-4 sm:p-5 flex flex-col flex-1 space-y-4">
                {/* Brand and Rating */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <Badge variant="outline" className="text-xs font-medium bg-primary/10 text-primary border-primary/30">
                    {product.brand}
                  </Badge>
                  {product.rating && (
                    <div className="flex items-center gap-1 text-sm font-medium">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{product.rating.toFixed(1)}</span>
                      {product.reviewCount && (
                        <span className="text-muted-foreground text-xs">({product.reviewCount})</span>
                      )}
                    </div>
                  )}
                </div>

                {/* Product Name */}
                <Link href={`/products/${product.slug}`}>
                  <h3 className="font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors text-sm sm:text-base">
                    {product.name}
                  </h3>
                </Link>

                {/* Features */}
                {product.features && product.features.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs px-2 py-0.5 bg-secondary/30">
                        {feature}
                      </Badge>
                    ))}
                    {product.features.length > 2 && (
                      <Badge variant="secondary" className="text-xs px-2 py-0.5 bg-secondary/30">
                        +{product.features.length - 2}
                      </Badge>
                    )}
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center gap-2 pt-1 mt-auto">
                  <span className="text-xl sm:text-2xl font-bold text-primary">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  {product.comparePrice && product.comparePrice > product.price && (
                    <span className="text-xs sm:text-sm line-through text-muted-foreground">
                      ₹{Math.floor(product.comparePrice).toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <Button
                  className="w-full gap-2 font-semibold text-sm sm:text-base py-2 sm:py-3"
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                >
                  <ShoppingCart className="w-4 h-4" />
                  {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {featuredProducts.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛍️</div>
            <h3 className="text-2xl font-bold mb-2">No Featured Products Yet</h3>
            <p className="text-lg text-muted-foreground mb-6">Check back soon for amazing deals!</p>
            <Button size="lg" asChild>
              <Link href="/products">Browse All Products</Link>
            </Button>
          </div>
        )}

        {/* CTA Section */}
        {featuredProducts.length > 0 && (
          <div className="text-center">
            <Button
              size="lg"
              className="px-8 py-6 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              asChild
            >
              <Link href="/products" className="flex items-center justify-center gap-2">
                View All Products
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
