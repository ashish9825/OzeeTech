import { ArrowRight, MessageSquare, Calendar, Users, Target, CheckCircle } from "lucide-react"

export function WorkflowSection() {
  const steps = [
    {
      icon: MessageSquare,
      title: "Start Now",
      description: "Tell us about your project, and click Send",
      timeline: "Today",
    },
    {
      icon: Calendar,
      title: "Planning",
      description: "We'll contact you and help plan a development effort",
      timeline: "in 24 hours",
    },
    {
      icon: Users,
      title: "Agreement",
      description: "Sign a master service agreement, and we'll schedule team allocation",
      timeline: "in 1 week",
    },
    {
      icon: Target,
      title: "Setup",
      description: "We'll set up communication, prioritize tasks, and set milestones",
      timeline: "in 10 days",
    },
    {
      icon: CheckCircle,
      title: "Results",
      description: "First tangible results",
      timeline: "in 1 month",
    },
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-4">How We Work Together</h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto px-4">
            Our streamlined process ensures your project moves from concept to reality efficiently
          </p>
        </div>

        <div className="relative">
          {/* Desktop horizontal layout */}
          <div className="hidden xl:flex items-center justify-between max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="group relative">
                  <div className="p-4 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 w-48">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                        <step.icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="text-xs font-semibold text-blue-600 mb-2">{step.timeline}</div>
                      <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>

                {/* Arrow connector */}
                {index < steps.length - 1 && (
                  <div className="flex items-center mx-2">
                    <ArrowRight className="w-6 h-6 text-blue-400 animate-pulse" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tablet horizontal layout */}
          <div className="hidden lg:flex xl:hidden items-start justify-center space-x-4 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="group relative">
                  <div className="p-3 transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 w-40">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-xs font-semibold text-blue-600 mb-1">{step.timeline}</div>
                      <h3 className="text-sm font-bold text-slate-900 mb-1">{step.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>
                {/* Vertical arrow for tablet */}
                {index < steps.length - 1 && (
                  <div className="mt-2">
                    <ArrowRight className="w-5 h-5 text-blue-400 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile vertical layout */}
          <div className="lg:hidden space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="p-4 sm:p-6 transition-all duration-500 transform hover:scale-105">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-blue-600 mb-1">{step.timeline}</div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>

                {/* Vertical connector line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-6 top-20 w-0.5 h-6 bg-gradient-to-b from-blue-400 to-blue-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-12 sm:mt-16">
          <a href="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              Start Your Project Today
            </button>
          </a>
        </div>
      </div>
    </section>
  )
}
