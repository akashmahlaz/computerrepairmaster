"use client"

import { useState } from "react"
import { useSession, signOut } from "@/lib/auth.client"
import Link from "next/link"
import {
  Menu,
  X,
  ShoppingCart,
  User,
  Settings,
  Package,
  Wrench,
  LogOut,
  LogIn,
  Phone,
  LayoutDashboard,
  BarChart3,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/mobile"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { useCartStore } from "@/store/cart"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { data: session, isPending } = useSession()
  const { itemCount } = useCartStore()

  const user = session?.user as { role?: string } | undefined
  const isAdmin = user?.role === "admin"

  return (
    <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-xl supports-backdrop-filter:bg-background/80 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-lg font-bold text-primary-foreground">🔧</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-sm text-foreground">Sunny's Repair</span>
              <span className="text-xs text-muted-foreground">Professional Tech Solutions</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {[
              { href: "/products", label: "Products" },
              { href: "/services", label: "Services" },
              { href: "/repair", label: "Repair" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Button */}
            <Link href="/cart" className="relative p-2 hover:bg-muted rounded-lg transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-accent text-accent-foreground">
                  {itemCount}
                </Badge>
              )}
            </Link>

            {/* User Menu */}
            {session?.user ? (
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="ghost" size="sm" className="gap-2 hidden sm:flex">
                    <User className="w-4 h-4" />
                    <span className="text-sm">{session.user.name || "Account"}</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 sm:hidden">
                    <User className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link href="/dashboard" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/orders" className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/repairs" className="flex items-center gap-2">
                      <Wrench className="w-4 h-4" />
                      My Repairs
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/profile" className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>

                  {isAdmin && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" />
                        Admin
                      </DropdownMenuLabel>
                      <DropdownMenuItem>
                        <Link href="/admin" className="flex items-center gap-2">
                          <LayoutDashboard className="w-4 h-4" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link href="/admin/products" className="flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          Products
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link href="/admin/analytics" className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4" />
                          Analytics
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}

                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button size="sm" className="hidden sm:inline-flex">
                <Link href="/sign-in" className="flex gap-2">
                  <LogIn className="w-4 h-4" />
                  Sign In
                </Link>
              </Button>
            )}

            {/* Emergency Repair Button - Desktop */}
            <Button className="hidden lg:inline-flex gap-2 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">Emergency</span>
            </Button>

            {/* Mobile Menu Toggle */}
            <button className="lg:hidden p-2 hover:bg-muted rounded-lg" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav className="lg:hidden pb-4 space-y-1 border-t border-border/40">
            {[
              { href: "/products", label: "Products" },
              { href: "/services", label: "Services" },
              { href: "/repair", label: "Repair Request" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2 text-sm hover:bg-muted rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
            {!session?.user && (
              <Button className="w-full mx-4 mt-2">
                <Link href="/sign-in" className="flex gap-2">
                  <LogIn className="w-4 h-4" />
                  Sign In
                </Link>
              </Button>
            )}
            <Link href="tel:+919915478886" className="block px-4">
              <Button className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90 mt-2">
                <Phone className="w-4 h-4" />
                Emergency Repair
              </Button>
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
