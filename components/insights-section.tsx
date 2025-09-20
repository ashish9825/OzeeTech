"use client"

import { Calendar, TrendingUp, Code, Users, Clock } from "lucide-react"
import { useState } from "react"

export function InsightsSection() {
  const [showAll, setShowAll] = useState(false)
  const [expanded, setExpanded] = useState(Array(6).fill(false))
  const handleSeeMore = (index: number) => {
    setExpanded((prev) => {
      const copy = [...prev]
      copy[index] = !copy[index]
      return copy
    })
  }
  const technicalInsights = [
    {
      title: "The Future of AI in Web Development",
      excerpt:
        "Exploring how artificial intelligence is revolutionizing the way we build and optimize web applications.",
      date: "Dec 15, 2024",
      readTime: "5 min read",
      category: "AI & Development",
      icon: <Code className="w-5 h-5" />,
  more: "AI is transforming web development by automating code generation, optimizing user experiences, and enabling smarter applications. Learn how to leverage AI tools and frameworks for your next project. Discover the latest AI-powered libraries, explore ethical considerations, and see real-world case studies of AI in production web apps.",
    },
    {
      title: "Microservices Architecture Best Practices",
      excerpt: "A comprehensive guide to implementing scalable microservices architecture for enterprise applications.",
      date: "Dec 10, 2024",
      readTime: "8 min read",
      category: "Architecture",
      icon: <TrendingUp className="w-5 h-5" />,
  more: "Microservices allow for scalable, maintainable enterprise apps. Discover best practices for service boundaries, communication, and deployment strategies. Learn about monitoring, security, and how to avoid common pitfalls when scaling microservices in cloud environments.",
    },
    {
      title: "Mobile-First Development Strategies",
      excerpt: "Why mobile-first approach is crucial for modern web development and how to implement it effectively.",
      date: "Dec 5, 2024",
      readTime: "6 min read",
      category: "Mobile Development",
      icon: <Code className="w-5 h-5" />,
  more: "A mobile-first approach ensures your site is fast and user-friendly on all devices. Learn how to design and develop for mobile users first. Explore responsive design frameworks, mobile performance optimization, and accessibility for touch interfaces.",
    },
    {
      title: "Cloud-Native Deployment Essentials",
      excerpt: "Master the basics of deploying scalable apps in the cloud for reliability and speed.",
      date: "Nov 28, 2024",
      readTime: "7 min read",
      category: "Cloud & DevOps",
      icon: <TrendingUp className="w-5 h-5" />,
  more: "Cloud-native deployment leverages containers, orchestration, and CI/CD pipelines for rapid delivery and scaling. Learn how to use Kubernetes, Docker, and cloud providers for your next project. Understand cost management, multi-cloud strategies, and disaster recovery planning.",
    },
    {
      title: "Accessibility in Modern Web Apps",
      excerpt: "Why accessibility matters and how to build inclusive digital experiences.",
      date: "Nov 20, 2024",
      readTime: "4 min read",
      category: "UX & Accessibility",
      icon: <Code className="w-5 h-5" />,
  more: "Accessible web apps reach more users and comply with legal standards. Learn practical tips for ARIA, keyboard navigation, and color contrast. See how to test accessibility, involve real users, and meet WCAG guidelines for your projects.",
    },
    {
      title: "Performance Optimization Techniques",
      excerpt: "Speed up your site with proven performance strategies for modern frameworks.",
      date: "Nov 10, 2024",
      readTime: "5 min read",
      category: "Performance",
      icon: <TrendingUp className="w-5 h-5" />,
  more: "Optimize images, code splitting, lazy loading, and caching to deliver lightning-fast user experiences. See how to measure and improve your Core Web Vitals. Discover profiling tools, server-side rendering benefits, and strategies for third-party script management.",
    },
  ]

  const companyUpdates = [
    {
      title: "Ozee Tech Expands to New Markets",
      excerpt:
        "We're excited to announce our expansion into healthcare and fintech sectors with specialized development teams.",
      date: "Dec 12, 2024",
      category: "Company News",
      icon: <Users className="w-5 h-5" />,
    },
    {
      title: "New Partnership with Leading Cloud Provider",
      excerpt: "Strategic partnership enables us to offer enhanced cloud solutions and faster deployment capabilities.",
      date: "Dec 8, 2024",
      category: "Partnerships",
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      title: "Team Growth: 50+ Developers Strong",
      excerpt: "Our development team has grown to over 50 skilled professionals across various technology stacks.",
      date: "Dec 3, 2024",
      category: "Team Updates",
      icon: <Users className="w-5 h-5" />,
    },
  ]

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-4">
            Our Insights
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl lg:max-w-3xl mx-auto px-4">
            Stay updated with the latest technical insights, industry trends, and company developments
          </p>
        </div>

        <div className="">
          {/* Technical Insights */}
          <div className="w-full">
            <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg flex-shrink-0">
                <Code className="w-4 h-4 sm:w-5 md:w-6 sm:h-5 md:h-6 text-blue-600" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">Technical Insights</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(showAll ? technicalInsights : technicalInsights.slice(0,2)).map((insight, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-[1.01] sm:hover:scale-[1.02] hover:-translate-y-1 border border-slate-100"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="p-1.5 sm:p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors flex-shrink-0">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600">{insight.icon}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full whitespace-nowrap">
                          {insight.category}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {insight.title}
                      </h4>
                      <p className="text-slate-600 text-sm mb-3">
                        {insight.excerpt}
                        {!expanded[index] ? (
                          <button
                            className="text-blue-600 hover:underline text-xs font-medium ml-2"
                            onClick={() => handleSeeMore(index)}
                          >
                            See More
                          </button>
                        ) : (
                          <span> {insight.more}
                            <button
                              className="text-blue-600 hover:underline text-xs font-medium ml-2"
                              onClick={() => handleSeeMore(index)}
                            >
                              See Less
                            </button>
                          </span>
                        )}
                      </p>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 flex-shrink-0" />
                            <span className="whitespace-nowrap">{insight.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 flex-shrink-0" />
                            <span className="whitespace-nowrap">{insight.readTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Company Updates removed as requested */}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          {!showAll ? (
            <button
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl text-sm sm:text-base"
              onClick={() => setShowAll(true)}
            >
              View All Insights
            </button>
          ) : (
            <button
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl text-sm sm:text-base"
              onClick={() => setShowAll(false)}
            >
              View Less Insights
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
