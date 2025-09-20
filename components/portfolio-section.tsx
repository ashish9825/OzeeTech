// "use client"

// import React from "react"
// import { Card } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { ExternalLink, ArrowRight } from "lucide-react"

// export function PortfolioSection() {
//   const [showAll, setShowAll] = React.useState(false);
//   const projects = [
//     {
//       title: "E-Commerce Platform",
//       category: "Web Development",
//       description:
//         "A modern e-commerce platform with advanced features including inventory management, payment processing, and analytics dashboard.",
//       image: "/modern-ecommerce-interface.png",
//       tags: ["React", "Node.js", "MongoDB", "Stripe"],
//       featured: true,
//     },
//     {
//       title: "Fitness Tracking App",
//       category: "Android Development",
//       description:
//         "A comprehensive fitness app with workout tracking, nutrition planning, and social features for Android devices.",
//       image: "/fitness-app-interface.png",
//       tags: ["Android", "Kotlin", "Firebase", "Material Design"],
//       featured: true,
//     },
//     {
//       title: "Restaurant Management System",
//       category: "Custom Software",
//       description:
//         "Complete restaurant management solution with POS, inventory tracking, and customer management features.",
//       image: "/restaurant-management-dashboard.png",
//       tags: ["Vue.js", "Laravel", "MySQL", "PWA"],
//       featured: false,
//     },
//     {
//       title: "Healthcare Portal",
//       category: "Web Development",
//       description:
//         "Patient management portal with appointment scheduling, medical records, and telemedicine capabilities.",
//       image: "/healthcare-patient-portal.png",
//       tags: ["Next.js", "TypeScript", "PostgreSQL", "WebRTC"],
//       featured: false,
//     },
//     {
//       title: "Learning Management App",
//       category: "Android Development",
//       description: "Educational app with course management, progress tracking, and interactive learning modules.",
//       image: "/placeholder-8ma0b.png",
//       tags: ["Android", "Java", "SQLite", "Video Streaming"],
//       featured: false,
//     },
//     {
//       title: "Real Estate Platform",
//       category: "Web Development",
//       description: "Property listing platform with advanced search, virtual tours, and agent management system.",
//       image: "/real-estate-website.png",
//       tags: ["React", "Express", "MongoDB", "Maps API"],
//       featured: false,
//     },
//   ]

//   const scrollToContact = () => {
//     const element = document.getElementById("contact")
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" })
//     }
//   }

//   return (
//     <section id="portfolio" className="py-20 bg-card/30">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
//             Our <span className="text-secondary">Portfolio</span>
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
//             Explore our recent projects and see how we've helped businesses transform their digital presence with
//             innovative solutions and cutting-edge technology.
//           </p>
//         </div>

//         {/* Unified Projects Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
//           {[...projects.filter((project) => project.featured), ...(showAll ? projects.filter((project) => !project.featured) : projects.filter((project) => !project.featured).slice(0, 4))].map((project, index) => (
//             <Card
//               key={index}
//               className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-background group w-full max-w-2xl mx-auto"
//               style={{ minHeight: '500px', maxHeight: '500px' }}
//             >
//               <div className="relative overflow-hidden">
//                 <img
//                   src={project.image || "/placeholder.svg"}
//                   alt={project.title}
//                   className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                 <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                   <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
//                     <ExternalLink className="w-4 h-4" />
//                   </Button>
//                 </div>
//               </div>
//               <div className="p-6">
//                 <span className="text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2 py-1 rounded-full border border-blue-200 dark:border-blue-800">
//                   {project.category}
//                 </span>
//                 <h3 className="text-xl font-semibold text-foreground mt-2 mb-2">{project.title}</h3>
//                 <p className="text-base text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
//                 <div className="flex flex-wrap gap-2">
//                   {project.tags.map((tag, tagIndex) => (
//                     <span
//                       key={tagIndex}
//                       className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-1 rounded border border-slate-200 dark:border-slate-700"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </Card>
//           ))}
//         </div>

//         {/* Show More / Show Less Button */}
//         <div className="text-center mb-12">
//           {projects.filter(p => !p.featured).length > 4 && (
//             <Button
//               variant="outline"
//               size="lg"
//               className="mx-auto bg-secondary text-secondary-foreground hover:bg-black hover:text-white active:bg-black active:text-white focus:bg-black focus:text-white"
//               onClick={() => setShowAll(s => !s)}
//             >
//               {showAll ? 'Show Less' : 'Show More'}
//             </Button>
//           )}
//         </div>

//         {/* CTA */}
//         <div className="text-center">
//           <p className="text-muted-foreground mb-6">Ready to start your next project?</p>
//           <a href="/contact">
//             <Button
//               size="lg"
//               className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg font-medium rounded-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
//             >
//               Let's Work Together
//               <ArrowRight className="ml-2 w-5 h-5" />
//             </Button>
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, ArrowRight } from "lucide-react"

export function PortfolioSection() {
  const [showAll, setShowAll] = React.useState(false);
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      description:
        "A modern e-commerce platform with advanced features including inventory management, payment processing, and analytics dashboard.",
      image: "/modern-ecommerce-interface.png",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      featured: true,
    },
    {
      title: "Fitness Tracking App",
      category: "Android Development",
      description:
        "A comprehensive fitness app with workout tracking, nutrition planning, and social features for Android devices.",
      image: "/fitness-app-interface.png",
      tags: ["Android", "Kotlin", "Firebase", "Material Design"],
      featured: true,
    },
    {
      title: "Restaurant Management System",
      category: "Custom Software",
      description:
        "Complete restaurant management solution with POS, inventory tracking, and customer management features.",
      image: "/restaurant-management-dashboard.png",
      tags: ["Vue.js", "Laravel", "MySQL", "PWA"],
      featured: false,
    },
    {
      title: "Healthcare Portal",
      category: "Web Development",
      description:
        "Patient management portal with appointment scheduling, medical records, and telemedicine capabilities.",
      image: "/healthcare-patient-portal.png",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "WebRTC"],
      featured: false,
    },
    {
      title: "Learning Management App",
      category: "Android Development",
      description: "Educational app with course management, progress tracking, and interactive learning modules.",
      image: "/placeholder-8ma0b.png",
      tags: ["Android", "Java", "SQLite", "Video Streaming"],
      featured: false,
    },
    {
      title: "Real Estate Platform",
      category: "Web Development",
      description: "Property listing platform with advanced search, virtual tours, and agent management system.",
      image: "/real-estate-website.png",
      tags: ["React", "Express", "MongoDB", "Maps API"],
      featured: false,
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="portfolio" className="py-20 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Our <span className="text-secondary">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore our recent projects and see how we've helped businesses transform their digital presence with
            innovative solutions and cutting-edge technology.
          </p>
        </div>

        {/* Unified Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {[...projects.filter((project) => project.featured), ...(showAll ? projects.filter((project) => !project.featured) : projects.filter((project) => !project.featured).slice(0, 4))].map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-background group w-full max-w-2xl mx-auto"
              style={{ minHeight: '500px', maxHeight: '500px' }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-foreground mt-2 mb-2">{project.title}</h3>
                <p className="text-base text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-1 rounded border border-slate-200 dark:border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        <div className="text-center mb-12">
          {/* Only show "Show More" button if there are more than 4 non-featured projects */}
          {projects.filter(p => !p.featured).length > 4 && (
            <Button
              variant="outline"
              size="lg"
              className="mx-auto bg-secondary text-secondary-foreground hover:bg-black hover:text-white active:bg-black active:text-white focus:bg-black focus:text-white"
              onClick={() => setShowAll(s => !s)}
            >
              {showAll ? 'Show Less' : 'Show More'}
            </Button>
          )}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">Ready to start your next project?</p>
          <a href="/contact">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg font-medium rounded-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
            >
              Let's Work Together
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
