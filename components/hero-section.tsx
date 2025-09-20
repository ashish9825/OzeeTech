"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Zap, Rocket } from "lucide-react"

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setTimeout(() => {
        const contactForm = element.querySelector("form")
        if (contactForm) {
          contactForm.classList.add("ring-2", "ring-blue-500", "ring-opacity-50")
          setTimeout(() => {
            contactForm.classList.remove("ring-2", "ring-blue-500", "ring-opacity-50")
          }, 3000)
        }
      }, 1000)
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='a' patternUnits='userSpaceOnUse' width='60' height='60'%3e%3ccircle cx='30' cy='30' r='1.5' fill='%2364748b' fillOpacity='0.08'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23a)'/%3e%3c/svg%3e")`,
          }}
        ></div>
        <div className="absolute inset-0 bg-white/40 dark:bg-slate-900/40"></div>
      </div>

      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-blue-100/60 dark:bg-blue-900/30 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-200/50 dark:border-blue-800/30">
          <Zap className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      <div
        className="absolute left-1/2 -translate-x-1/2 animate-float"
        style={{
          animationDelay: "4s",
          bottom: '16px', // default for mobile
        }}
      >
        <div className="w-14 h-14 bg-purple-100/60 dark:bg-purple-900/30 rounded-full flex items-center justify-center backdrop-blur-sm border border-purple-200/50 dark:border-purple-800/30">
          <Rocket className="w-7 h-7 text-purple-600 dark:text-purple-400" />
        </div>
      </div>
      {/* Responsive adjustment for larger screens */}
      <style jsx>{`
        @media (min-width: 640px) {
          .hero-rocket {
            bottom: 10rem !important;
            left: 5rem !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-3 py-2 sm:px-4 sm:py-2 rounded-full bg-blue-50/80 dark:bg-blue-950/80 text-blue-800 dark:text-blue-200 text-xs sm:text-sm font-medium mb-6 sm:mb-8 animate-slide-in-up border border-blue-200/60 dark:border-blue-800/60 mx-4 backdrop-blur-sm">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 flex-shrink-0" />
            <span className="whitespace-nowrap">Trusted by 100+ Businesses</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-slate-900 dark:text-slate-100 mb-4 sm:mb-6 animate-slide-in-up text-balance px-2">
            Empowering Businesses with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
              Digital Solutions
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto animate-slide-in-up text-pretty px-4">
            Transform your business with cutting-edge website development and Android app solutions. We create digital
            experiences that drive growth and innovation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-in-up">
            <a href="/contact">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg font-medium rounded-lg transition-all duration-200 hover:shadow-xl hover:scale-105 group"
              >
                Send us a Message
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="/portfolio">
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 text-lg font-medium rounded-lg transition-all duration-200 hover:shadow-lg group"
              >
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                View Our Work
              </Button>
            </a>
          
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-slide-in-up">
            {[
              { number: "100+", label: "Projects Completed" },
              { number: "50+", label: "Happy Clients" },
              { number: "3+", label: "Years Experience" },
              { number: "24/7", label: "Support Available" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-secondary mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
