import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Features from "@/components/features"
import ChatDemo from "@/components/chat-demo"
import About from "@/components/about"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ScrollToSection from "@/components/scroll-to-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <ScrollToSection />
      <Navbar />
      <Hero />
      <Features />
      <ChatDemo />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}

