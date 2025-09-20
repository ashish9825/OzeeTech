import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  CreditCard,
  Shield,
  Zap,
  Globe,
  BarChart3,
  Smartphone,
  CheckCircle,
  ArrowRight,
  Wallet,
  RefreshCw,
} from "lucide-react"
import Link from "next/link"

export default function PaymentsPage() {
  const features = [
    {
      icon: Shield,
      title: "Advanced Security",
      description: "PCI DSS compliant solutions with end-to-end encryption and fraud detection",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Sub-second transaction processing with 99.9% uptime guarantee",
    },
    {
      icon: Globe,
      title: "Global Payments",
      description: "Accept payments in 150+ currencies with multi-language support",
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Comprehensive dashboards with transaction insights and revenue tracking",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Seamless mobile payment experience with digital wallet integration",
    },
    {
      icon: RefreshCw,
      title: "Automated Reconciliation",
      description: "Automatic settlement and reconciliation with detailed reporting",
    },
  ]

  const solutions = [
    {
      title: "Payment Gateway Integration",
      description: "Secure payment processing with multiple gateway support and failover mechanisms",
      technologies: ["Stripe", "PayPal", "Razorpay", "Square", "Webhook Management"],
    },
    {
      title: "Digital Wallet Solutions",
      description: "Custom wallet applications with P2P transfers, bill payments, and merchant integration",
      technologies: ["React Native", "Blockchain", "KYC/AML", "Biometric Auth"],
    },
    {
      title: "Fintech Platforms",
      description: "Complete financial service platforms with lending, investment, and banking features",
      technologies: ["Microservices", "API Gateway", "Machine Learning", "Compliance Tools"],
    },
    {
      title: "Cryptocurrency Solutions",
      description: "Crypto payment processing, exchange platforms, and DeFi applications",
      technologies: ["Web3", "Smart Contracts", "Ethereum", "Bitcoin Integration"],
    },
  ]

  const benefits = [
    "Reduce transaction costs by up to 30%",
    "Increase conversion rates by 25%",
    "99.9% payment success rate",
    "PCI DSS Level 1 compliance",
    "24/7 fraud monitoring and prevention",
    "Multi-currency and multi-language support",
  ]

  const industries = [
    "E-commerce & Retail",
    "Subscription Services",
    "Marketplace Platforms",
    "Gaming & Entertainment",
    "Healthcare & Telemedicine",
    "Education & E-learning",
    "Travel & Hospitality",
    "Financial Services",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Payment & Fintech
              <span className="text-blue-600 dark:text-blue-400"> Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              Build secure, scalable payment systems and fintech applications. From payment gateways to digital wallets,
              we create solutions that handle billions in transactions safely.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Enterprise-Grade Payment Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built with security, scalability, and compliance at the core
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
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

      {/* Solutions Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Payment Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive fintech solutions for modern businesses
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-600 dark:text-blue-400">{solution.title}</CardTitle>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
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

      {/* Industries We Serve */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Industries We Serve</h2>
            <p className="text-xl text-muted-foreground">Payment solutions tailored for diverse business sectors</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">{industry}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Our Payment Solutions?</h2>
              <p className="text-xl text-muted-foreground">Proven results that drive business growth</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Payment Solution?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our payment technology can help you process transactions securely, reduce costs, and scale
            your business globally.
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
