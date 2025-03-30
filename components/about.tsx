"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="section-padding bg-secondary dark:bg-gray-800 pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold mb-4 dark:text-white"
            >
              About Sorvx
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-600 dark:text-gray-300"
            >
              Pioneering the future of AI technology
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 dark:from-purple-500/40 dark:to-indigo-500/40"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm p-8 rounded-xl shadow-lg max-w-xs text-center">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto mb-4 flex items-center justify-center">
                      <img src="https://iili.io/3AhZvVe.jpg" alt="Founder Avatar" className="h-full w-full rounded-full" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 dark:text-white">Sagar Bhusal</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">Founder & CEO</p>
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href="https://sagarb.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center"
                      >
                        Visit Website <ExternalLink className="ml-2 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold mb-4 dark:text-white">Our Story</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Founded by Sagar Bhusal, Sorvx began with a vision to make advanced AI technology accessible to
                businesses of all sizes. Our flagship product, Sorvx AI Chat Powered by Sorvx-S2-70B Core model, represents years of innovation in natural
                language processing and machine learning.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Today, Sorvx is just building it's legacy. 
                enhance productivity.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}