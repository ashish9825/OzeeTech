"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { OnDemandModal } from "@/components/on-demand-modal"
import {
  Menu,
  X,
  Code,
  Smartphone,
  ChevronDown,
  ShoppingCart,
  Truck,
  Dumbbell,
  CreditCard,
  Film,
  GraduationCap,
  Calendar,
  UtensilsCrossed,
  Heart,
} from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false)
  const [isMobileIndustriesOpen, setIsMobileIndustriesOpen] = useState(false)
  const [isOnDemandModalOpen, setIsOnDemandModalOpen] = useState(false)
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMenuOpen && !(event.target as Element).closest(".mobile-menu-container")) {
        setIsMenuOpen(false)
        setIsMobileIndustriesOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isMenuOpen])

  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact", href: "/contact" },
  ]

  const industriesItems = [
    { name: "E-commerce", href: "/industries/e-commerce", icon: ShoppingCart },
    { name: "On-demand", href: "#", icon: Truck, isModal: true },
    { name: "Fitness", href: "/industries/fitness", icon: Dumbbell },
    { name: "Payments", href: "/industries/payments", icon: CreditCard },
    { name: "Entertainment", href: "/industries/entertainment", icon: Film },
    { name: "Education", href: "/industries/education", icon: GraduationCap },
    { name: "Event", href: "/industries/event", icon: Calendar },
    { name: "Restaurant", href: "/industries/restaurant", icon: UtensilsCrossed },
    { name: "Health", href: "/industries/health", icon: Heart },
  ]

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  const handleDropdownEnter = () => {
    if (window.innerWidth >= 768) {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current)
        dropdownTimeoutRef.current = null
      }
      setIsIndustriesOpen(true)
    }
  }

  const handleDropdownLeave = () => {
    if (window.innerWidth >= 768) {
      dropdownTimeoutRef.current = setTimeout(() => {
        setIsIndustriesOpen(false)
      }, 300)
    }
  }

  const handleIndustryClick = (item: (typeof industriesItems)[0], e: React.MouseEvent) => {
    if (item.isModal) {
      e.preventDefault()
      setIsOnDemandModalOpen(true)
      setIsIndustriesOpen(false)
      setIsMenuOpen(false)
      setIsMobileIndustriesOpen(false)
    }
  }

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current)
      }
    }
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white backdrop-blur-sm shadow-lg border-b border-border/50"
            : "bg-white"
        }`}
      >
        <div className="container mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <Code className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-accent rounded-full flex items-center justify-center">
                  <Smartphone className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-white" />
                </div>
              </div>
              <span className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">
                Ozee<span className="text-blue-600 dark:text-blue-400">Tech</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-all duration-200 hover:scale-105 cursor-pointer relative group ${
                    isActive(item.href) ? "text-secondary" : "text-foreground hover:text-secondary"
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-200 group-hover:w-full"></span>
                </Link>
              ))}

              <div className="relative" onMouseEnter={handleDropdownEnter} onMouseLeave={handleDropdownLeave}>
                <button
                  className={`font-medium transition-all duration-200 flex items-center space-x-1 cursor-pointer hover:scale-105 relative group ${
                    pathname.startsWith("/industries") ? "text-secondary" : "text-foreground hover:text-secondary"
                  }`}
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isIndustriesOpen ? "rotate-180" : ""}`}
                  />
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-200 group-hover:w-full"></span>
                </button>

                {/* Desktop Dropdown Menu */}
                {isIndustriesOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 bg-background/95 backdrop-blur-sm border border-border rounded-xl shadow-xl py-2 z-50 animate-in slide-in-from-top-2 duration-200"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    {industriesItems.map((item) => {
                      const IconComponent = item.icon
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={(e) => handleIndustryClick(item, e)}
                          className="flex items-center space-x-3 px-4 py-3 text-foreground hover:bg-muted/50 hover:text-secondary transition-all duration-200 cursor-pointer group hover:translate-x-1"
                        >
                          <IconComponent className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                          <span className="font-medium">{item.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link href="/contact">
                <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-4 lg:px-6 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:scale-105 cursor-pointer">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-secondary/50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 rotate-90" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden fixed left-0 right-0 top-14 sm:top-16 bg-background/98 backdrop-blur-sm border-t border-border/50 mobile-menu-container animate-in slide-in-from-top-2 duration-300 max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-4rem)] overflow-y-auto">
              <nav className="flex flex-col p-3 sm:p-4 space-y-1 sm:space-y-2 pb-6">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-left font-medium py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg transition-all duration-200 cursor-pointer hover:bg-muted/80 hover:translate-x-1 ${
                      isActive(item.href)
                        ? "text-secondary bg-muted/50 border border-secondary/20"
                        : "text-foreground hover:text-secondary"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                <div className="border-t border-border/50 pt-3 sm:pt-4 mt-3 sm:mt-4">
                  <button
                    onClick={() => setIsMobileIndustriesOpen(!isMobileIndustriesOpen)}
                    className="flex items-center justify-between w-full font-medium text-foreground py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg hover:bg-muted/80 hover:text-secondary transition-all duration-200 cursor-pointer"
                  >
                    <span>Industries</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isMobileIndustriesOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Mobile Industries Dropdown */}
                  {isMobileIndustriesOpen && (
                    <div className="mt-2 space-y-1 animate-in slide-in-from-top-2 duration-200 max-h-64 overflow-y-auto">
                      {industriesItems.map((item) => {
                        const IconComponent = item.icon
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={(e) => {
                              handleIndustryClick(item, e)
                              if (!item.isModal) {
                                setIsMenuOpen(false)
                                setIsMobileIndustriesOpen(false)
                              }
                            }}
                            className="flex items-center space-x-3 py-2.5 sm:py-3 px-4 sm:px-6 ml-2 sm:ml-4 text-foreground hover:text-secondary hover:bg-muted/60 rounded-lg transition-all duration-200 cursor-pointer hover:translate-x-1 group"
                          >
                            <IconComponent className="w-4 h-4 transition-transform duration-200 group-hover:scale-110 flex-shrink-0" />
                            <span className="font-medium text-sm sm:text-base">{item.name}</span>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* Mobile CTA Button */}
                <div className="pt-3 sm:pt-4 mt-2">
                  <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                    <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-200 hover:shadow-lg cursor-pointer text-sm sm:text-base">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* OnDemandModal Component */}
      <OnDemandModal isOpen={isOnDemandModalOpen} onClose={() => setIsOnDemandModalOpen(false)} />
    </>
  )
}
