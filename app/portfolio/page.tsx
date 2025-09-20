import { Header } from "@/components/header"
import { PortfolioSection } from "@/components/portfolio-section"
import { Footer } from "@/components/footer"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <PortfolioSection />
      </div>
      <Footer />
    </main>
  )
}
