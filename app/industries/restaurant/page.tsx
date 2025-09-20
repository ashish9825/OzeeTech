import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  UtensilsCrossed,
  ShoppingCart,
  Clock,
  MapPin,
  Star,
  CreditCard,
  Users,
  CheckCircle,
  ArrowRight,
  ChefHat,
  Truck,
  BarChart3,
  Calendar,
} from "lucide-react"
import Link from "next/link"

export default function RestaurantPage() {
  const features = [
    {
      icon: ShoppingCart,
      title: "Online Ordering",
      description: "Seamless food ordering with menu customization and real-time order tracking",
    },
    {
      icon: MapPin,
      title: "Delivery Management",
      description: "Integrated delivery system with route optimization and driver tracking",
    },
    {
      icon: Calendar,
      title: "Table Reservations",
      description: "Smart reservation system with availability management and customer preferences",
    },
    {
      icon: CreditCard,
      title: "Payment Processing",
      description: "Secure payment gateway with multiple payment options and split billing",
    },
    {
      icon: Star,
      title: "Review & Rating",
      description: "Customer feedback system with review management and reputation monitoring",
    },
    {
      icon: BarChart3,
      title: "Restaurant Analytics",
      description: "Comprehensive insights on sales, popular items, and customer behavior",
    },
  ]

  const solutions = [
    {
      title: "Food Delivery Platform",
      description: "Multi-restaurant delivery platform like UberEats with customer and driver apps",
      technologies: ["React Native", "Real-time Tracking", "Payment Gateway", "Push Notifications"],
    },
    {
      title: "Restaurant Management System",
      description: "Complete POS system with inventory, staff management, and analytics",
      technologies: ["React", "Node.js", "Inventory Management", "Staff Scheduling", "Reports"],
    },
    {
      title: "Table Booking Platform",
      description: "OpenTable-style reservation system with availability and customer management",
      technologies: ["Next.js", "Calendar Integration", "SMS Notifications", "Customer CRM"],
    },
    {
      title: "Cloud Kitchen Solution",
      description: "Virtual restaurant platform optimized for delivery-only operations",
      technologies: ["Order Management", "Kitchen Display", "Delivery Integration", "Analytics"],
    },
  ]

  const benefits = [
    "Increase online orders by 60%",
    "Reduce operational costs by 35%",
    "Improve customer satisfaction by 45%",
    "Streamline kitchen operations",
    "Real-time order and delivery tracking",
    "Comprehensive business analytics",
  ]

  const restaurantTypes = [
    { icon: ChefHat, title: "Fine Dining", description: "Upscale restaurants and bistros" },
    { icon: Truck, title: "Food Trucks", description: "Mobile food vendors" },
    { icon: UtensilsCrossed, title: "Quick Service", description: "Fast food and casual dining" },
    { icon: Users, title: "Chain Restaurants", description: "Multi-location franchises" },
    { icon: Clock, title: "Cloud Kitchens", description: "Delivery-only operations" },
    { icon: Star, title: "Specialty Cuisine", description: "Ethnic and specialty restaurants" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center">
                <UtensilsCrossed className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Restaurant & Food
              <span className="text-amber-600 dark:text-amber-400"> Technology</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              Revolutionize your restaurant business with cutting-edge technology. From online ordering to delivery
              management, we build solutions that satisfy customers and boost revenue.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3">
                  <Link href="/contact">Start Your Project</Link>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="px-8 py-3 bg-transparent">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Complete Restaurant Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to run a modern restaurant business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Restaurant Types We Serve</h2>
            <p className="text-xl text-muted-foreground">Tailored solutions for every type of food business</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurantTypes.map((type, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <type.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{type.title}</h3>
                <p className="text-sm text-muted-foreground">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Restaurant Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive platforms that streamline operations and enhance customer experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-amber-600 dark:text-amber-400">{solution.title}</CardTitle>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Choose Our Restaurant Solutions?
              </h2>
              <p className="text-xl text-muted-foreground">Proven results that transform restaurant operations</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 to-orange-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Restaurant?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our restaurant technology can help you increase orders, improve operations, and delight
            customers with exceptional dining experiences.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="px-8 py-3">
              Get Started Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
