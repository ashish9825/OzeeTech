import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, MapPin, Ticket, Camera, BarChart3, CheckCircle, ArrowRight, Bell } from "lucide-react"
import Link from "next/link"

export default function EventPage() {
  const features = [
    {
      icon: Calendar,
      title: "Event Management",
      description: "Complete event lifecycle management from planning to post-event analytics",
    },
    {
      icon: Ticket,
      title: "Ticketing System",
      description: "Secure ticket sales with QR codes, seat selection, and payment processing",
    },
    {
      icon: Users,
      title: "Attendee Management",
      description: "Registration, check-in, networking features, and attendee engagement tools",
    },
    {
      icon: MapPin,
      title: "Venue Management",
      description: "Interactive maps, floor plans, and location-based services",
    },
    {
      icon: Camera,
      title: "Live Streaming",
      description: "Hybrid events with live streaming, virtual booths, and remote participation",
    },
    {
      icon: BarChart3,
      title: "Event Analytics",
      description: "Real-time insights, attendance tracking, and post-event reporting",
    },
  ]

  const solutions = [
    {
      title: "Event Management Platform",
      description: "Comprehensive platform for event organizers with booking, payments, and analytics",
      technologies: ["React", "Node.js", "Stripe", "QR Code", "Push Notifications"],
    },
    {
      title: "Conference & Summit Apps",
      description: "Mobile apps for conferences with schedules, networking, and live polling",
      technologies: ["React Native", "Real-time Chat", "Live Streaming", "Offline Support"],
    },
    {
      title: "Virtual Event Platform",
      description: "Online event platform with virtual booths, networking lounges, and presentations",
      technologies: ["WebRTC", "3D Virtual Spaces", "Video Conferencing", "Interactive Features"],
    },
    {
      title: "Ticketing & Registration",
      description: "White-label ticketing solution with fraud prevention and analytics",
      technologies: ["Payment Gateway", "Fraud Detection", "Mobile Tickets", "Access Control"],
    },
  ]

  const benefits = [
    "Increase event attendance by 35%",
    "Reduce operational costs by 50%",
    "Improve attendee satisfaction by 40%",
    "Real-time event monitoring and control",
    "Seamless hybrid event experiences",
    "Comprehensive post-event analytics",
  ]

  const eventTypes = [
    { icon: Users, title: "Corporate Events", description: "Conferences, seminars, team building" },
    { icon: Calendar, title: "Festivals & Concerts", description: "Music festivals, cultural events" },
    { icon: MapPin, title: "Trade Shows", description: "Exhibitions, product launches" },
    { icon: Camera, title: "Webinars & Virtual", description: "Online events and workshops" },
    { icon: Ticket, title: "Sports Events", description: "Tournaments, matches, competitions" },
    { icon: Bell, title: "Social Events", description: "Weddings, parties, celebrations" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center">
                <Calendar className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Event Management
              <span className="text-orange-600 dark:text-orange-400"> Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              Create unforgettable events with our comprehensive event management platforms. From ticketing to live
              streaming, we build solutions that bring people together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Complete Event Management Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to plan, execute, and analyze successful events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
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

      {/* Event Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Event Types We Support</h2>
            <p className="text-xl text-muted-foreground">Versatile solutions for every type of event</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventTypes.map((type, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mx-auto mb-4">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Event Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive platforms that streamline event management and enhance attendee experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-orange-600 dark:text-orange-400">{solution.title}</CardTitle>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300"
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
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Our Event Solutions?</h2>
              <p className="text-xl text-muted-foreground">
                Proven results that make events more successful and memorable
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-red-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Create Amazing Events?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our event management technology can help you create memorable experiences, increase
            attendance, and streamline operations.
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
