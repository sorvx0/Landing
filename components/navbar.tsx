"use client"

import { motion } from "framer-motion"
import { Brain, Zap, Shield, BarChart, MessageSquare, Code, Cpu, Cloud, TrendingUp } from "lucide-react"

const features = [
  {
    icon: <Brain className="h-10 w-10 text-primary" />,
    title: "Advanced AI",
    description: "Powered by state-of-the-art Sorvx-S2-70B model for human-like understanding and responses.",
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: "Lightning Fast",
    description: "Get instant responses with our optimized infrastructure designed for speed and efficiency.",
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    title: "Secure & Private",
    description: "Enterprise-grade security with end-to-end encryption to keep your data safe and confidential.",
  },
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: "Data Analytics",
    description: "Transform raw data into actionable insights with powerful analytical capabilities.",
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-primary" />,
    title: "Natural Conversations",
    description: "Engage in fluid, context-aware conversations that feel natural and intuitive.",
  },
  {
    icon: <Code className="h-10 w-10 text-primary" />,
    title: "API Integration {coming soon}",
    description: "Seamlessly integrate Sorvx AI into your existing applications with our robust API.",
  },
  {
    icon: <Cpu className="h-10 w-10 text-primary" />,
    title: "High Performance",
    description: "Experience unparalleled performance with cutting-edge AI processing capabilities.",
  },
  {
    icon: <Cloud className="h-10 w-10 text-primary" />,
    title: "Cloud Compatibility",
    description: "Easily deploy and scale your AI solutions with full cloud compatibility.",
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: "Continuous Improvement",
    description: "Benefit from continuous updates and improvements to keep your AI solution state-of-the-art.",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Features() {
  return (
    <section id="features" className="section-padding bg-secondary dark:bg-gray-800 pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-4 dark:text-white"
          >
            Powerful Features
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Discover what makes Sorvx the best choice for coders seeking best AI model in Nepal.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100 dark:border-gray-800 feature-card"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}