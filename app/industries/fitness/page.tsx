import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, Users, Calendar, Trophy, Heart, Smartphone, BarChart3, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function FitnessPage() {
  const features = [
    {
      icon: Users,
      title: "Member Management",
      description: "Complete member profiles, membership plans, and automated billing systems",
    },
    {
      icon: Calendar,
      title: "Class Scheduling",
      description: "Easy booking system for fitness classes, personal training, and group sessions",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description: "Advanced analytics for member progress, workout history, and goal achievement",
    },
    {
      icon: Heart,
      title: "Health Monitoring",
      description: "Integration with wearables and health tracking devices for comprehensive monitoring",
    },
    {
      icon: Trophy,
      title: "Gamification",
      description: "Achievement badges, leaderboards, and challenges to keep members motivated",
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Native iOS and Android apps for members and trainers with offline capabilities",
    },
  ]

  const solutions = [
    {
      title: "Gym Management System",
      description: "Complete gym management with member check-ins, equipment tracking, and staff management",
      technologies: ["React Native", "Node.js", "MongoDB", "IoT Integration"],
    },
    {
      title: "Personal Training Platform",
      description: "Connect trainers with clients, schedule sessions, and track progress remotely",
      technologies: ["Flutter", "Firebase", "Video Calling", "Payment Gateway"],
    },
    {
      title: "Fitness Marketplace",
      description: "Multi-vendor platform for fitness equipment, supplements, and training programs",
      technologies: ["Next.js", "Stripe", "AWS", "Real-time Chat"],
    },
    {
      title: "Wellness Community App",
      description: "Social platform for fitness enthusiasts with challenges, forums, and expert advice",
      technologies: ["React Native", "GraphQL", "Push Notifications", "Social Features"],
    },
  ]

  const benefits = [
    "Increase member retention by 40%",
    "Automate 80% of administrative tasks",
    "Boost revenue through digital services",
    "Improve member engagement and satisfaction",
    "Streamline operations and reduce costs",
    "Scale your business with data-driven insights",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Fitness & Wellness
              <span className="text-green-600 dark:text-green-400"> Technology Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              Transform your fitness business with cutting-edge technology. From gym management systems to personal
              training apps, we build solutions that motivate members and streamline operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive Fitness Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We develop feature-rich applications that cater to every aspect of the fitness industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-500 group hover:scale-105 hover:-translate-y-3 hover:rotate-1"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Fitness Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tailored technology solutions for different segments of the fitness industry
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-500 group hover:scale-105 hover:-translate-y-2 hover:rotate-1"
              >
                <CardHeader>
                  <CardTitle className="text-xl text-green-600 dark:text-green-400 group-hover:scale-105 transition-transform duration-300">
                    {solution.title}
                  </CardTitle>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300"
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
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Our Fitness Solutions?</h2>
              <p className="text-xl text-muted-foreground">Proven results that transform fitness businesses</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Fitness Business?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our fitness technology solutions can help you engage members, streamline operations, and
            grow your business.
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
