"use client"

import { motion } from "framer-motion"
import { Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white dark:bg-gray-900 pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-4 dark:text-white"
          >
            Contact Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Get in touch with our team for any inquiries or support
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700"
        >
          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2 dark:text-white">Email Us</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">For general inquiries:</p>
                    <Link href="mailto:info@sorvx.com" className="text-primary hover:underline">
                      info@sorvx.com
                    </Link>
                    <p className="text-gray-600 dark:text-gray-300 mt-2 mb-2">For support:</p>
                    <Link href="mailto:support@sorvx.com" className="text-primary hover:underline">
                      support@sorvx.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2 dark:text-white">Call Us</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">Customer Service:</p>
                    <Link href="tel:+1-800-SORVX-AI" className="text-primary hover:underline">
                      +1-800-SORVX-AI
                    </Link>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2 dark:text-white">Visit Us</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Sorvx AI Headquarters
                      <br />
                      123 Innovation Drive
                      <br />
                      San Francisco, CA 94105
                      <br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-4 dark:text-white">Business Hours</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Monday - Friday: 9:00 AM - 6:00 PM PST
                    <br />
                    Saturday: 10:00 AM - 4:00 PM PST
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Button asChild size="lg">
                <Link href="mailto:info@sorvx.com">Email Us Now</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

