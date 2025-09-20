import {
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
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function IndustriesPage() {
  const industries = [
    {
      name: "E-commerce",
      icon: ShoppingCart,
      description:
        "Complete online store solutions with payment integration, inventory management, and customer analytics.",
      href: "/industries/e-commerce",
      color: "bg-green-500",
    },
    {
      name: "On-demand Services",
      icon: Truck,
      description:
        "Real-time service booking platforms with GPS tracking, payment processing, and customer management.",
      href: "/industries/on-demand",
      color: "bg-blue-500",
    },
    {
      name: "Fitness & Wellness",
      icon: Dumbbell,
      description: "Fitness tracking apps, workout planners, nutrition guides, and wellness community platforms.",
      href: "/industries/fitness",
      color: "bg-orange-500",
    },
    {
      name: "Payments & Fintech",
      icon: CreditCard,
      description: "Secure payment gateways, digital wallets, financial management tools, and banking solutions.",
      href: "/industries/payments",
      color: "bg-purple-500",
    },
    {
      name: "Entertainment",
      icon: Film,
      description: "Streaming platforms, gaming applications, social media apps, and content management systems.",
      href: "/industries/entertainment",
      color: "bg-red-500",
    },
    {
      name: "Education",
      icon: GraduationCap,
      description: "E-learning platforms, course management systems, virtual classrooms, and educational tools.",
      href: "/industries/education",
      color: "bg-indigo-500",
    },
    {
      name: "Event Management",
      icon: Calendar,
      description: "Event planning platforms, ticket booking systems, venue management, and attendee engagement tools.",
      href: "/industries/event",
      color: "bg-pink-500",
    },
    {
      name: "Restaurant & Food",
      icon: UtensilsCrossed,
      description:
        "Food delivery apps, restaurant management systems, menu digitization, and customer ordering platforms.",
      href: "/industries/restaurant",
      color: "bg-yellow-500",
    },
    {
      name: "Healthcare",
      icon: Heart,
      description:
        "Telemedicine platforms, patient management systems, health tracking apps, and medical record solutions.",
      href: "/industries/health",
      color: "bg-teal-500",
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Industries We <span className="text-blue-600">Serve</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We provide specialized technology solutions across various industries, helping businesses transform their
            operations with cutting-edge digital solutions.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry) => {
            const IconComponent = industry.icon
            return (
              <Link
                key={industry.name}
                href={industry.href}
                className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-500/50"
              >
                <div
                  className={`w-12 h-12 ${industry.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-blue-600 transition-colors">
                  {industry.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{industry.description}</p>
                <div className="mt-4 flex items-center text-blue-600 group-hover:text-blue-700 transition-colors">
                  <span className="text-sm font-medium">Learn More</span>
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-4">Don't See Your Industry?</h2>
          <p className="text-muted-foreground mb-8">
            We work with businesses across all sectors. Contact us to discuss your specific needs.
          </p>
          <Link href="/contact">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium">
              Get Custom Solution
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
