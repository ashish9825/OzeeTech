import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Stethoscope,
  Calendar,
  Shield,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Activity,
  Pill,
  FileText,
} from "lucide-react"
import Link from "next/link"

export default function HealthPage() {
  const features = [
    {
      icon: Stethoscope,
      title: "Telemedicine Platform",
      description: "Secure video consultations with doctors and healthcare professionals",
    },
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      description: "Smart booking system with availability management and automated reminders",
    },
    {
      icon: FileText,
      title: "Electronic Health Records",
      description: "HIPAA-compliant patient records with secure data management",
    },
    {
      icon: Pill,
      title: "Medication Management",
      description: "Prescription tracking, refill reminders, and drug interaction alerts",
    },
    {
      icon: Activity,
      title: "Health Monitoring",
      description: "Integration with wearables and IoT devices for continuous health tracking",
    },
    {
      icon: Shield,
      title: "Data Security",
      description: "End-to-end encryption and HIPAA compliance for patient data protection",
    },
  ]

  const solutions = [
    {
      title: "Telemedicine Platform",
      description: "Complete telehealth solution with video consultations, prescriptions, and patient management",
      technologies: ["WebRTC", "HIPAA Compliance", "E-Prescribing", "Payment Processing"],
    },
    {
      title: "Hospital Management System",
      description: "Comprehensive HMS with patient records, billing, inventory, and staff management",
      technologies: ["React", "Node.js", "Database Security", "Role-based Access", "Reporting"],
    },
    {
      title: "Health & Wellness Apps",
      description: "Patient-focused apps for health tracking, medication reminders, and wellness programs",
      technologies: ["React Native", "HealthKit", "Push Notifications", "Data Analytics"],
    },
    {
      title: "Medical Practice Software",
      description: "Practice management solution for clinics with scheduling, billing, and patient communication",
      technologies: ["Cloud-based", "Insurance Integration", "Automated Billing", "Patient Portal"],
    },
  ]

  const benefits = [
    "Improve patient outcomes by 40%",
    "Reduce administrative costs by 50%",
    "Increase patient satisfaction by 65%",
    "HIPAA compliant and secure",
    "24/7 remote patient monitoring",
    "Streamlined healthcare workflows",
  ]

  const healthcareTypes = [
    { icon: Stethoscope, title: "Primary Care", description: "Family medicine and general practice" },
    { icon: Heart, title: "Cardiology", description: "Heart and cardiovascular care" },
    { icon: Activity, title: "Mental Health", description: "Therapy and psychiatric services" },
    { icon: Users, title: "Pediatrics", description: "Children's healthcare" },
    { icon: Clock, title: "Emergency Care", description: "Urgent and emergency services" },
    { icon: Pill, title: "Pharmacy", description: "Medication management and dispensing" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-950/20 dark:to-blue-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-600 rounded-2xl flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Healthcare & Medical
              <span className="text-teal-600 dark:text-teal-400"> Technology</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
              Transform healthcare delivery with innovative digital solutions. From telemedicine platforms to patient
              management systems, we build technology that improves patient outcomes and streamlines healthcare
              operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Advanced Healthcare Features</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              HIPAA-compliant solutions designed for modern healthcare delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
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

      {/* Healthcare Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Healthcare Specialties We Serve</h2>
            <p className="text-xl text-muted-foreground">Specialized solutions for different areas of healthcare</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {healthcareTypes.map((type, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Healthcare Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive platforms that enhance patient care and streamline healthcare operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-teal-600 dark:text-teal-400">{solution.title}</CardTitle>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {solution.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300"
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
                Why Choose Our Healthcare Solutions?
              </h2>
              <p className="text-xl text-muted-foreground">
                Proven results that improve patient care and operational efficiency
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Revolutionize Healthcare?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our healthcare technology can help you improve patient outcomes, reduce costs, and
            streamline your healthcare operations.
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
