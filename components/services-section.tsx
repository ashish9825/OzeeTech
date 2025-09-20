"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Globe, Smartphone, Palette, Code, ArrowRight, CheckCircle, Zap, Shield, Rocket } from "lucide-react"
import Link from "next/link"

export function ServicesSection() {
  const services = [
    {
      icon: Globe,
      title: "Website Design & Development",
      description:
        "Custom websites that are fast, responsive, and optimized for conversions. From simple landing pages to complex web applications.",
      features: ["Responsive Design", "SEO Optimized", "Fast Loading", "CMS Integration"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Smartphone,
      title: "Android App Development",
      description:
        "Native Android applications that provide seamless user experiences and leverage the latest mobile technologies.",
      features: ["Native Performance", "Material Design", "Play Store Ready", "Offline Support"],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "User-centered design that creates intuitive and engaging experiences for your customers across all platforms.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Code,
      title: "Custom Software Solutions",
      description:
        "Tailored software solutions that address your specific business needs and integrate seamlessly with your workflow.",
      features: ["Custom Development", "API Integration", "Database Design", "Cloud Deployment"],
      color: "from-orange-500 to-red-500",
    },
  ]

  // Use Next.js Link for Learn More navigation

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Our <span className="text-secondary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            We offer comprehensive digital solutions to help your business thrive in the modern world. From concept to
            deployment, we've got you covered.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Link href={`/services/${service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`} passHref legacyBehavior>
              <Card
                key={index}
                className="p-8 hover:shadow-xl transition-all duration-500 border-0 bg-card group hover:scale-105 hover:-translate-y-2 hover:rotate-1 cursor-pointer"
              >
                <div className="flex items-start space-x-6">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center flex-shrink-0 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-secondary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="group/btn bg-transparent w-full mt-2 hover:bg-black hover:text-white active:bg-black active:text-white focus:bg-black focus:text-white"
                      onClick={e => e.stopPropagation()}
                    >
                      <Link href={`/services/${service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`} passHref legacyBehavior>
                        <span className="flex items-center justify-center w-full h-full">
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-300" />
                        </span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Process Section */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-8">Our Development Process</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Discovery", desc: "We understand your needs and goals" },
              { icon: Rocket, title: "Development", desc: "We build with precision and care" },
              { icon: Shield, title: "Delivery", desc: "We ensure quality and provide support" },
            ].map((step, index) => (
              <div
                key={index}
                className="relative group hover:scale-105 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200 dark:border-blue-800 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <step.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                  {step.title}
                </h4>
                <p className="text-muted-foreground">{step.desc}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg font-medium rounded-lg transition-all duration-300 hover:shadow-xl hover:scale-110 hover:-translate-y-1"
          >
            Start Your Project Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        {/* ...existing code... */}
        </div>
      </div>
    </section>
  )
}
