import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { WorkflowSection } from "@/components/workflow-section"
import { InsightsSection } from "@/components/insights-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <WorkflowSection />
      <InsightsSection />
      <Footer />
    </main>
  )
}
