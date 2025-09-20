"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

const serviceDetails = [
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    description:
      "Custom websites that are fast, responsive, and optimized for conversions. From simple landing pages to complex web applications.",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading", "CMS Integration"],
    details: [
      "We build modern websites using the latest technologies.",
      "Our designs are tailored to your brand and audience.",
      "SEO and performance are at the core of every project.",
      "Easy content management and scalability."
    ],
  },
  {
    slug: "android-app-development",
    title: "Android App Development",
    description:
      "Native Android applications that provide seamless user experiences and leverage the latest mobile technologies.",
    features: ["Native Performance", "Material Design", "Play Store Ready", "Offline Support"],
    details: [
      "Apps built for speed and reliability.",
      "Material Design for intuitive user experience.",
      "Full Play Store deployment support.",
      "Offline capabilities for uninterrupted use."
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "User-centered design that creates intuitive and engaging experiences for your customers across all platforms.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    details: [
      "Deep user research and persona development.",
      "Wireframes and prototypes for rapid iteration.",
      "Design systems for consistency and scalability.",
      "Engaging interfaces for web and mobile."
    ],
  },
  {
    slug: "custom-software-solutions",
    title: "Custom Software Solutions",
    description:
      "Tailored software solutions that address your specific business needs and integrate seamlessly with your workflow.",
    features: ["Custom Development", "API Integration", "Database Design", "Cloud Deployment"],
    details: [
      "End-to-end custom software development.",
      "Robust API and third-party integrations.",
      "Secure database architecture.",
      "Cloud deployment for scalability and reliability."
    ],
  },
]

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  // Import Header
  const { Header } = require("@/components/header")
  const service = serviceDetails.find(s => s.slug === params.slug)

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
        <Link href="/services">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <>
      <Header />
  <section className="pt-24 bg-background min-h-[70vh]">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-secondary/10 to-accent/10 py-12 mb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl font-bold text-secondary mb-4 text-balance">{service.title}</h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-xl">{service.description}</p>
            <Link href="/contact">
              <Button size="lg" className="bg-secondary text-secondary-foreground mt-2">Start Your Project</Button>
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img src="/placeholder-8ma0b.png" alt="Service" className="rounded-2xl shadow-lg w-full max-w-xs md:max-w-sm object-cover" />
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {service.features.map((feature, idx) => (
            <div key={idx} className="bg-card rounded-xl p-6 flex items-center gap-3 shadow hover:shadow-lg transition-all duration-300">
              <CheckCircle className="w-6 h-6 text-secondary" />
              <span className="text-base font-medium text-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Details Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <Card className="p-8 shadow-lg rounded-2xl">
          <h2 className="text-2xl font-bold text-foreground mb-4">What We Offer</h2>
          <ul className="list-disc pl-6 text-foreground mb-6">
            {service.details.map((detail, idx) => (
              <li key={idx} className="mb-2 text-base">{detail}</li>
            ))}
          </ul>
          <Link href="/contact">
            <Button size="lg" className="bg-secondary text-secondary-foreground w-full mt-4">Get Started</Button>
          </Link>
        </Card>
      </div>

      {/* Testimonials Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">What Our Clients Say</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-6 rounded-xl shadow-md">
            <p className="text-lg text-muted-foreground mb-4">“Ozee Tech delivered exactly what we needed. The team was professional, responsive, and the results exceeded our expectations!”</p>
            <div className="flex items-center gap-3">
              <img src="/placeholder-user.jpg" alt="Client" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <span className="font-semibold text-foreground">Amit S.</span>
                <span className="block text-sm text-muted-foreground">Startup Founder</span>
              </div>
            </div>
          </Card>
          <Card className="p-6 rounded-xl shadow-md">
            <p className="text-lg text-muted-foreground mb-4">“The design and development process was smooth and transparent. Highly recommend Ozee Tech for any digital project!”</p>
            <div className="flex items-center gap-3">
              <img src="/placeholder-user.jpg" alt="Client" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <span className="font-semibold text-foreground">Priya K.</span>
                <span className="block text-sm text-muted-foreground">Business Owner</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Back Button */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link href="/services">
          <Button variant="outline" className="flex items-center gap-2 w-full bg-transparent hover:bg-black hover:text-white active:bg-black active:text-white focus:bg-black focus:text-white">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Button>
        </Link>
      </div>
      </section>
    </>
  )
}
