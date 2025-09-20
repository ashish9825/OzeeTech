"use client"

import { Card } from "@/components/ui/card"
import { Target, Eye, Heart, Users, Award, Lightbulb, Mail, Linkedin } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            About <span className="text-secondary">Ozee Tech</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            We are a passionate team of developers and designers dedicated to transforming businesses through innovative
            digital solutions. Our expertise spans web development, mobile applications, and custom software solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Story */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Our Story</h3>
            <p className="text-muted-foreground leading-relaxed">
              Founded with a vision to bridge the gap between technology and business success, Ozee Tech has been at the
              forefront of digital innovation. We understand that every business is unique, and we craft tailored
              solutions that align with your specific goals.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team combines technical expertise with creative thinking to deliver solutions that not only meet your
              current needs but also scale with your future growth. We believe in building long-term partnerships with
              our clients.
            </p>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
              <img
                src="/modern-tech-team-working-on-computers-in-office.jpg"
                alt="Ozee Tech team working"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary rounded-full flex items-center justify-center shadow-xl">
              <Award className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 text-center hover:shadow-lg transition-all duration-500 border-0 bg-background group hover:scale-105 hover:-translate-y-3 hover:rotate-1">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
              <Target className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-secondary transition-colors duration-300">
              Our Mission
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To empower businesses with cutting-edge digital solutions that drive growth, enhance efficiency, and
              create meaningful connections with their customers.
            </p>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-all duration-500 border-0 bg-background group hover:scale-105 hover:-translate-y-3 hover:rotate-1">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
              <Eye className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
              Our Vision
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the leading technology partner for businesses seeking innovative digital transformation, recognized
              for our excellence and commitment to client success.
            </p>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-all duration-500 border-0 bg-background group hover:scale-105 hover:-translate-y-3 hover:rotate-1">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
              Our Values
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Innovation, integrity, and client-centricity guide everything we do. We believe in transparent
              communication and delivering exceptional value in every project.
            </p>
          </Card>
        </div>

        {/* Meet Our Leadership Section */}
        <div className="mt-20 mb-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">Meet Our Leadership</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">Our leadership team brings vision, expertise, and a commitment to excellence. Get to know the people driving Ozee Tech forward.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center mb-16">
          {/* Founder Card */}
          <div className="group bg-background rounded-2xl shadow-lg hover:shadow-xl border-0 p-8 flex flex-col items-center transition-all duration-300 hover:scale-105 hover:-translate-y-2 cursor-pointer">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-secondary mb-4 group-hover:scale-110 transition-transform duration-300">
              <img src="/professional-founder-headshot.png" alt="Founder" className="w-full h-full object-cover" />
            </div>
            <h4 className="text-xl font-bold text-secondary mb-2 group-hover:text-foreground transition-colors duration-300">Ashish Chaudhary</h4>
            <span className="text-sm font-medium text-muted-foreground mb-2">Founder & CEO</span>
            <p className="text-base text-muted-foreground text-center mb-4">Visionary leader with a passion for technology and business transformation. Ashish brings years of experience in software development, product strategy, and building high-performing teams.</p>
            <div className="flex space-x-3 mt-2">
              <a href="mailto:ashish@ozeetech.com" className="bg-secondary/10 p-2 rounded-full hover:bg-secondary transition-colors duration-200">
                <Mail className="w-5 h-5 text-secondary group-hover:text-white" />
              </a>
              <a href="https://linkedin.com/in/ashish9825" target="_blank" rel="noopener" className="bg-secondary/10 p-2 rounded-full hover:bg-secondary transition-colors duration-200">
                <Linkedin className="w-5 h-5 text-secondary group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Director Card */}
          <div className="group bg-background rounded-2xl shadow-lg hover:shadow-xl border-0 p-8 flex flex-col items-center transition-all duration-300 hover:scale-105 hover:-translate-y-2 cursor-pointer">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-accent mb-4 group-hover:scale-110 transition-transform duration-300">
              <img src="/professional-marketing-director.png" alt="Director" className="w-full h-full object-cover" />
            </div>
            <h4 className="text-xl font-bold text-accent mb-2 group-hover:text-foreground transition-colors duration-300">Priya Sharma</h4>
            <span className="text-sm font-medium text-muted-foreground mb-2">Marketing Director</span>
            <p className="text-base text-muted-foreground text-center mb-4">Priya specializes in digital marketing, brand strategy, and client engagement. She ensures Ozee Tech's solutions reach the right audience and deliver measurable results for our clients.</p>
            <div className="flex space-x-3 mt-2">
              <a href="mailto:priya@ozeetech.com" className="bg-accent/10 p-2 rounded-full hover:bg-accent transition-colors duration-200">
                <Mail className="w-5 h-5 text-accent group-hover:text-white" />
              </a>
              <a href="https://linkedin.com/in/priyasharma" target="_blank" rel="noopener" className="bg-accent/10 p-2 rounded-full hover:bg-accent transition-colors duration-200">
                <Linkedin className="w-5 h-5 text-accent group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Why Choose Ozee Tech Section */}
        <div className="mb-4 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Why Choose Ozee Tech?</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: "Expert Team", desc: "Skilled developers and designers" },
              { icon: Lightbulb, title: "Innovation First", desc: "Latest technologies and trends" },
              { icon: Award, title: "Quality Assured", desc: "Rigorous testing and optimization" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-4 rounded-lg bg-card/50 group hover:bg-card hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-foreground group-hover:text-secondary transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* End of About Section */}
      {/* End main grid and section */}
    </div>
  </section>
 )
}
