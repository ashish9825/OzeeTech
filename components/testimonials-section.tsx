"use client"

import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { useState } from "react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      content:
        "Ozee Tech transformed our online presence completely. Their attention to detail and technical expertise exceeded our expectations. The website they built has increased our conversions by 150%.",
      rating: 5,
      avatar: "/professional-woman-ceo.png",
    },
    {
      name: "Michael Chen",
      role: "Founder, FitLife App",
      content:
        "The Android app development team at Ozee Tech is exceptional. They delivered a high-quality fitness app that our users love. The app has maintained a 4.8-star rating on the Play Store.",
      rating: 5,
      avatar: "/professional-founder-headshot.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, GreenEats",
      content:
        "Working with Ozee Tech was a game-changer for our restaurant chain. Their custom management system streamlined our operations and improved customer satisfaction significantly.",
      rating: 5,
      avatar: "/professional-marketing-director.png",
    },
    {
      name: "David Thompson",
      role: "CTO, HealthCare Plus",
      content:
        "The team delivered a robust healthcare portal that meets all compliance requirements. Their expertise in both frontend and backend development is impressive.",
      rating: 5,
      avatar: "/professional-cto-headshot.png",
    },
    {
      name: "Priya Singh",
      role: "Product Manager, EduLearn",
      content:
        "Ozee Tech's team was proactive and creative. Our educational platform is now more engaging and user-friendly. Highly recommended!",
      rating: 5,
      avatar: "/education-platform-logo.png",
    },
    {
      name: "Amit Verma",
      role: "CEO, PropFinder",
      content:
        "The real estate platform built by Ozee Tech is robust and scalable. Their support and expertise made the process seamless.",
      rating: 5,
      avatar: "/real-estate-logo.png",
    },
    {
      name: "Rohit Sharma",
      role: "Owner, GreenEats",
      content:
        "Ozee Tech's management system improved our restaurant operations and customer experience. Great team to work with!",
      rating: 5,
      avatar: "/abstract-restaurant-logo.png",
    },
    {
      name: "Anjali Mehta",
      role: "CTO, HealthCare Plus",
      content:
        "Their healthcare portal is secure, reliable, and easy to use. Ozee Tech exceeded our expectations in every way.",
      rating: 5,
      avatar: "/healthcare-company-logo.png",
    },
  ]

  const [showAll, setShowAll] = useState(false)

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            What Our <span className="text-secondary">Clients Say</span>
          </h2>
          <p className="text-lg text-muted max-w-3xl mx-auto text-pretty">
            Don't just take our word for it. Here's what our satisfied clients have to say about working with Ozee Tech
            and the results we've delivered.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {(showAll ? testimonials : testimonials.slice(0, 6)).map((testimonial, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-shadow duration-300 border-0 bg-card relative">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-secondary/20" />
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                  <p className="text-sm text-muted">{testimonial.role}</p>
                  <div className="flex space-x-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted leading-relaxed italic">"{testimonial.content}"</p>
            </Card>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        <div className="text-center mb-12">
          {testimonials.length > 6 && (
            <button
              className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-medium hover:bg-black hover:text-white transition-all duration-200"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "98%", label: "Client Satisfaction" },
            { number: "150+", label: "Projects Delivered" },
            { number: "4.9/5", label: "Average Rating" },
            { number: "24h", label: "Response Time" },
          ].map((stat, index) => (
            <div key={index}>
              <div className="text-3xl font-bold text-secondary mb-2">{stat.number}</div>
              <div className="text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
