import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  GraduationCap,
  BookOpen,
  Users,
  Video,
  Award,
  BarChart3,
  Calendar,
  CheckCircle,
  ArrowRight,
  Brain,
  Globe,
  Laptop,
  PenTool,
} from "lucide-react"
import Link from "next/link"

export default function EducationPage() {
  const features = [
    {
      icon: BookOpen,
      title: "Course Management",
      description: "Comprehensive LMS with course creation, content delivery, and progress tracking",
    },
    {
      icon: Video,
      title: "Interactive Learning",
      description: "Video lectures, live sessions, quizzes, and interactive assignments",
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description: "Discussion forums, group projects, and peer-to-peer learning features",
    },
    {
      icon: Award,
      title: "Assessment & Certification",
      description: "Automated grading, certificates, and skill-based assessments",
    },
    {
      icon: BarChart3,
      title: "Learning Analytics",
      description: "Detailed insights into student performance and learning patterns",
    },
    {
      icon: Calendar,
      title: "Scheduling & Planning",
      description: "Class scheduling, assignment deadlines, and academic calendar management",
    },
  ]

  const solutions = [
    {
      title: "Learning Management System",
      description: "Complete LMS platform for schools, universities, and corporate training programs",
      technologies: ["React", "Node.js", "MongoDB", "Video Streaming", "AI Proctoring"],
    },
    {
      title: "Online Course Marketplace",
      description: "Udemy-style platform for course creators with payment processing and analytics",
      technologies: ["Next.js", "Stripe", "AWS", "Content Delivery", "Mobile Apps"],
    },
    {
      title: "Virtual Classroom Platform",
      description: "Zoom-like solution with whiteboard, screen sharing, and breakout rooms",
      technologies: ["WebRTC", "Real-time Collaboration", "Recording", "Chat System"],
    },
    {
      title: "Educational Mobile Apps",
      description: "Interactive learning apps for K-12 students with gamification and progress tracking",
      technologies: ["React Native", "Gamification", "Offline Learning", "Parent Dashboard"],
    },
  ]

  const benefits = [
    "Improve learning outcomes by 45%",
    "Reduce administrative workload by 60%",
    "Increase student engagement by 70%",
    "Support unlimited concurrent users",
    "Mobile-first responsive design",
    "Advanced analytics and reporting",
  ]

  const educationTypes = [
    { icon: GraduationCap, title: "Higher Education", description: "Universities and colleges" },
    { icon: BookOpen, title: "K-12 Schools", description: "Primary and secondary education" },
    { icon: Laptop, title: "Corporate Training", description: "Employee skill development" },
    { icon: Brain, title: "Skill Development", description: "Professional certifications" },
    { icon: Globe, title: "Language Learning", description: "Multilingual education platforms" },
    { icon: PenTool, title: "Creative Arts", description: "Art, music, and design courses" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-indigo-50 to-cyan-50 dark:from-indigo-950/20 dark:to-cyan-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Education & E-Learning
              <span className="text-indigo-600 dark:text-indigo-400"> Platforms</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              Transform education with innovative learning platforms. From LMS systems to interactive courses, we build
              solutions that make learning accessible, engaging, and effective.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive Learning Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to create engaging educational experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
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

      {/* Education Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Education Sectors We Serve</h2>
            <p className="text-xl text-muted-foreground">
              Tailored solutions for every type of educational institution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {educationTypes.map((type, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-cyan-600 rounded-lg flex items-center justify-center mx-auto mb-4">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Education Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive platforms that enhance learning and teaching experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-indigo-600 dark:text-indigo-400">{solution.title}</CardTitle>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300"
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
                Why Choose Our Education Solutions?
              </h2>
              <p className="text-xl text-muted-foreground">Proven results that transform learning experiences</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-cyan-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Education?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our education technology can help you create engaging learning experiences, improve
            outcomes, and scale your educational programs.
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
