"use client"

import { useEffect } from "react"

export default function ScrollToSection() {
  useEffect(() => {
    // Function to handle smooth scrolling to sections
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash) {
        // Remove the # from the hash
        const id = hash.substring(1)
        const element = document.getElementById(id)

        if (element) {
          // Get the height of the fixed header
          const header = document.querySelector("header")
          const headerHeight = header ? header.getBoundingClientRect().height : 0

          // Calculate the position to scroll to (accounting for the header)
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.scrollY - headerHeight - 20 // 20px extra padding

          // Scroll to the element
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }
      }
    }

    // Handle initial hash on page load
    if (window.location.hash) {
      // Use setTimeout to ensure the DOM is fully loaded
      setTimeout(handleHashChange, 100)
    }

    // Add event listener for hash changes
    window.addEventListener("hashchange", handleHashChange)

    // Handle clicks on hash links
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const link = target.closest("a")

      if (link && link.hash && link.hash.startsWith("#") && document.getElementById(link.hash.substring(1))) {
        e.preventDefault()

        // Update the URL without triggering a page reload
        window.history.pushState(null, "", link.hash)

        // Manually trigger the scroll
        const id = link.hash.substring(1)
        const element = document.getElementById(id)

        if (element) {
          const header = document.querySelector("header")
          const headerHeight = header ? header.getBoundingClientRect().height : 0

          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.scrollY - headerHeight - 20

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }
      }
    }

    // Add event listener for link clicks
    document.addEventListener("click", handleLinkClick)

    // Clean up event listeners
    return () => {
      window.removeEventListener("hashchange", handleHashChange)
      document.removeEventListener("click", handleLinkClick)
    }
  }, [])

  return null
}

