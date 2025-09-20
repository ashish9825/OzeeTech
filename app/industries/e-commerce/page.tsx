import { ShoppingCart, CreditCard, BarChart3, Shield, Smartphone, Globe, Package, Users } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function EcommercePage() {
  const features = [
    {
      icon: ShoppingCart,
      title: "Shopping Cart & Checkout",
      description: "Seamless shopping experience with abandoned cart recovery and one-click checkout",
    },
    {
      icon: CreditCard,
      title: "Payment Integration",
      description: "Multiple payment gateways including PayPal, Stripe, and local payment methods",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Comprehensive sales analytics, customer insights, and performance tracking",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "PCI DSS compliance, SSL encryption, and fraud protection systems",
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive",
      description: "Optimized for all devices with progressive web app capabilities",
    },
    {
      icon: Globe,
      title: "Multi-language Support",
      description: "Internationalization with multiple currencies and language options",
    },
    {
      icon: Package,
      title: "Inventory Management",
      description: "Real-time stock tracking, automated reordering, and supplier management",
    },
    {
      icon: Users,
      title: "Customer Management",
      description: "CRM integration, customer profiles, and personalized shopping experiences",
    },
  ]

  const solutions = [
    {
      title: "B2C E-commerce Stores",
      description: "Complete online retail solutions with product catalogs, shopping carts, and customer management.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    },
    {
      title: "B2B Marketplaces",
      description: "Multi-vendor platforms with seller dashboards, commission management, and bulk ordering.",
      technologies: ["Next.js", "PostgreSQL", "Redis", "AWS"],
    },
    {
      title: "Subscription Commerce",
      description: "Recurring billing systems with subscription management and customer retention tools.",
      technologies: ["React", "Express", "Stripe", "MongoDB"],
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            E-commerce <span className="text-green-600">Solutions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Build powerful online stores and marketplaces that drive sales and enhance customer experience. From simple
            product catalogs to complex multi-vendor platforms.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* Solutions Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our E-commerce Solutions</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">{solution.title}</h3>
                <p className="text-muted-foreground mb-6">{solution.description}</p>
                <div className="flex flex-wrap gap-2">
                  {solution.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Launch Your Online Store?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss your e-commerce requirements and build a solution that drives results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-medium">
                <Link href="/contact">Start Your Project</Link>
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-lg font-medium bg-transparent"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
