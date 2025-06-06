"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, Moon, Sun } from "lucide-react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()

    // Close mobile menu if open
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    }

    const section = document.getElementById(sectionId)
    if (section) {
      // Get header height to offset scroll position
      const header = document.querySelector("header")
      const headerHeight = header ? header.getBoundingClientRect().height : 0

      // Calculate position
      const elementPosition = section.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerHeight - 20

      // Scroll to section
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })

      // Update URL without page reload
      window.history.pushState(null, "", `#${sectionId}`)
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-md dark:bg-gray-900/90" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image src="https://sorx.cc/logo" alt="Sorvx AI Logo" width={40} height={40} className="mr-2" />
              <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Sorvx</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              onClick={(e) => handleNavClick(e, "features")}
              className="text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              Features
            </a>
            <a
              href="#demo"
              onClick={(e) => handleNavClick(e, "demo")}
              className="text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              Demo
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, "about")}
              className="text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              Contact
            </a>
            {mounted && (
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="mr-2">
                {resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}
            <Button asChild>
              <Link href="https://chat.sorvx.com">Try Sorvx AI</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            {mounted && (
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="mr-2">
                {resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800"
        >
          <div className="container mx-auto px-4 py-4 space-y-4">
            <a
              href="#features"
              onClick={(e) => handleNavClick(e, "features")}
              className="block text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              Features
            </a>
            <a
              href="#demo"
              onClick={(e) => handleNavClick(e, "demo")}
              className="block text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              Demo
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, "about")}
              className="block text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="block text-gray-700 hover:text-primary transition-colors dark:text-gray-300 dark:hover:text-primary"
            >
              Contact
            </a>
            <Button asChild className="w-full">
              <Link href="https://chat.sorvx.com">Try Sorvx AI</Link>
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}