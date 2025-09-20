import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Film,
  Play,
  Music,
  Gamepad2,
  Users,
  Tv,
  Headphones,
  CheckCircle,
  ArrowRight,
  Camera,
  Mic,
  Radio,
  Video,
} from "lucide-react"
import Link from "next/link"

export default function EntertainmentPage() {
  const features = [
    {
      icon: Play,
      title: "Video Streaming",
      description: "High-quality video streaming platforms with adaptive bitrate and CDN integration",
    },
    {
      icon: Music,
      title: "Audio Streaming",
      description: "Music and podcast platforms with offline downloads and personalized playlists",
    },
    {
      icon: Gamepad2,
      title: "Gaming Platforms",
      description: "Multiplayer gaming solutions with real-time communication and leaderboards",
    },
    {
      icon: Users,
      title: "Social Features",
      description: "Community building with comments, likes, shares, and user-generated content",
    },
    {
      icon: Tv,
      title: "Live Broadcasting",
      description: "Real-time streaming with chat, donations, and interactive features",
    },
    {
      icon: Headphones,
      title: "Immersive Experience",
      description: "AR/VR integration and 360-degree content for next-gen entertainment",
    },
  ]

  const solutions = [
    {
      title: "OTT Streaming Platform",
      description: "Netflix-style streaming service with content management, user profiles, and analytics",
      technologies: ["React Native", "AWS Media Services", "CDN", "Machine Learning"],
    },
    {
      title: "Music Streaming App",
      description: "Spotify-like platform with music discovery, playlists, and social sharing",
      technologies: ["Flutter", "Audio Processing", "Recommendation Engine", "Offline Sync"],
    },
    {
      title: "Gaming Community Platform",
      description: "Discord-style platform for gamers with voice chat, tournaments, and streaming",
      technologies: ["WebRTC", "Real-time Database", "Voice Processing", "Live Streaming"],
    },
    {
      title: "Content Creator Platform",
      description: "YouTube-style platform for creators with monetization, analytics, and community tools",
      technologies: ["Video Processing", "Payment Gateway", "Analytics", "Content Moderation"],
    },
  ]

  const benefits = [
    "Increase user engagement by 60%",
    "Reduce content delivery costs by 40%",
    "Support millions of concurrent users",
    "99.9% uptime with global CDN",
    "Advanced analytics and insights",
    "Monetization and revenue optimization",
  ]

  const contentTypes = [
    { icon: Video, title: "Video Content", description: "Movies, TV shows, documentaries" },
    { icon: Music, title: "Audio Content", description: "Music, podcasts, audiobooks" },
    { icon: Gamepad2, title: "Interactive Games", description: "Mobile, web, and console games" },
    { icon: Camera, title: "Live Streaming", description: "Real-time broadcasts and events" },
    { icon: Mic, title: "Voice Content", description: "Radio shows, voice chats" },
    { icon: Radio, title: "Podcasts", description: "Talk shows, educational content" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                <Film className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Entertainment & Media
              <span className="text-purple-600 dark:text-purple-400"> Platforms</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              Create engaging entertainment experiences that captivate audiences. From streaming platforms to gaming
              communities, we build solutions that entertain millions worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Next-Gen Entertainment Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built for scale, engagement, and immersive user experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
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

      {/* Content Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Content Types We Support</h2>
            <p className="text-xl text-muted-foreground">Versatile platforms for all forms of digital entertainment</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentTypes.map((type, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mx-auto mb-4">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Entertainment Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive platforms that engage and entertain audiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-600 dark:text-purple-400">{solution.title}</CardTitle>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300"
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
                Why Choose Our Entertainment Solutions?
              </h2>
              <p className="text-xl text-muted-foreground">
                Proven results that captivate audiences and drive engagement
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Create Your Entertainment Platform?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our entertainment technology can help you engage audiences, build communities, and create
            memorable experiences.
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
