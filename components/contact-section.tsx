"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Users,
  Headphones,
  Zap,
  Shield,
  Award,
  Globe,
} from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 text-balance">
            Get In <span className="text-blue-600 dark:text-blue-400">Touch</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto text-pretty">
            Ready to transform your business with cutting-edge digital solutions? Let's discuss your project and bring
            your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="p-8 border-0 bg-white dark:bg-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send us a Message</h3>
            {isSubmitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Message Sent!</h4>
                <p className="text-slate-600 dark:text-slate-300">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                        className="w-full transition-all duration-200 focus:ring-2 focus:ring-blue-500 hover:border-blue-300 placeholder:text-slate-700 dark:placeholder:text-slate-300"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                        className="w-full transition-all duration-200 focus:ring-2 focus:ring-blue-500 hover:border-blue-300 placeholder:text-slate-700 dark:placeholder:text-slate-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                        className="w-full transition-all duration-200 focus:ring-2 focus:ring-blue-500 hover:border-blue-300 placeholder:text-slate-700 dark:placeholder:text-slate-300"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 cursor-pointer hover:border-blue-300"
                    >
                      <option value="">Select a service</option>
                      <option value="web-development">Website Development</option>
                      <option value="android-development">Android App Development</option>
                      <option value="ui-ux-design">UI/UX Design</option>
                      <option value="custom-software">Custom Software Solutions</option>
                      <option value="consultation">Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                     Project Details *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 cursor-pointer hover:border-blue-300 placeholder:text-slate-700 dark:placeholder:text-slate-300"
                    placeholder="Tell us about your project, timeline, and any specific requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 hover:shadow-lg hover:scale-[1.02] cursor-pointer"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Send Message
                </Button>
              </form>
            )}
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="p-6 border-0 bg-white dark:bg-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h3>
              <div className="space-y-4">
                <a href="mailto:hello@ozeetech.com" className="flex items-center space-x-4 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 p-3 rounded-lg transition-all duration-200 no-underline">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Email</p>
                    <span className="text-slate-600 dark:text-slate-300">hello@ozeetech.com</span>
                  </div>
                </a>
                <a href="tel:+15551234567" className="flex items-center space-x-4 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 p-3 rounded-lg transition-all duration-200 no-underline">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Phone className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Phone</p>
                    <span className="text-slate-600 dark:text-slate-300">+1 (555) 123-4567</span>
                  </div>
                </a>
                <div className="flex items-center space-x-4 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 p-3 rounded-lg transition-all duration-200">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Office</p>
                    <p className="text-slate-600 dark:text-slate-300">123 Tech Street, Digital City, DC 12345</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 p-3 rounded-lg transition-all duration-200">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Business Hours</p>
                    <p className="text-slate-600 dark:text-slate-300">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Why Choose Us */}
            <Card className="p-6 border-0 bg-white dark:bg-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Why Choose Ozee Tech?</h3>
              <div className="space-y-4">
                {[
                  {
                    icon: MessageSquare,
                    title: "Free Consultation",
                    desc: "Get expert advice at no cost",
                    color: "text-blue-600 dark:text-blue-400",
                    bg: "bg-blue-100 dark:bg-blue-900/30",
                  },
                  {
                    icon: Users,
                    title: "Dedicated Team",
                    desc: "Assigned project manager",
                    color: "text-green-600 dark:text-green-400",
                    bg: "bg-green-100 dark:bg-green-900/30",
                  },
                  {
                    icon: Headphones,
                    title: "24/7 Support",
                    desc: "Round-the-clock assistance",
                    color: "text-purple-600 dark:text-purple-400",
                    bg: "bg-purple-100 dark:bg-purple-900/30",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 group cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 p-3 rounded-lg transition-all duration-200"
                  >
                    <div
                      className={`w-8 h-8 ${item.bg} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}
                    >
                      <item.icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white text-sm">{item.title}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Zap,
              title: "Fast Delivery",
              desc: "Quick turnaround times",
              color: "text-yellow-600 dark:text-yellow-400",
              bg: "bg-yellow-100 dark:bg-yellow-900/30",
            },
            {
              icon: Shield,
              title: "Secure Solutions",
              desc: "Enterprise-grade security",
              color: "text-red-600 dark:text-red-400",
              bg: "bg-red-100 dark:bg-red-900/30",
            },
            {
              icon: Award,
              title: "Quality Assured",
              desc: "100% satisfaction guarantee",
              color: "text-indigo-600 dark:text-indigo-400",
              bg: "bg-indigo-100 dark:bg-indigo-900/30",
            },
            {
              icon: Globe,
              title: "Global Reach",
              desc: "Serving clients worldwide",
              color: "text-teal-600 dark:text-teal-400",
              bg: "bg-teal-100 dark:bg-teal-900/30",
            },
          ].map((feature, index) => (
            <Card
              key={index}
              className="p-6 border-0 bg-white dark:bg-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group"
            >
              <div
                className={`w-12 h-12 ${feature.bg} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
