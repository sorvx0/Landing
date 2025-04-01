"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const botResponses = [
  "I can help you analyze that data. Would you like me to generate a visualization?",
  "Based on your requirements, I recommend the following approach to solve this problem.",
  "I've processed your document and extracted the key insights. Here's a summary.",
  "I can translate that content into 20+ languages with high accuracy.",
  "Let me search for the most relevant information about that topic.",
]

export default function ChatDemo() {
  const [messages, setMessages] = useState([{ role: "bot", content: "Hello! How can I assist you today?" }])
  const [isTyping, setIsTyping] = useState(false)
  const [currentBotResponse, setCurrentBotResponse] = useState(0)

  // Auto-demo animation
  useEffect(() => {
    const demoInterval = setInterval(() => {
      // Add user message
      setMessages((prev) => [
        ...prev,
        {
          role: "user",
          content: "Can you help me with data analysis?",
        },
      ])

      setIsTyping(true)

      // Add bot response after delay
      setTimeout(() => {
        setIsTyping(false)
        setMessages((prev) => [...prev, { role: "bot", content: botResponses[currentBotResponse] }])

        // Cycle through bot responses
        setCurrentBotResponse((prev) => (prev + 1) % botResponses.length)

        // Reset messages after a few exchanges
        if (messages.length > 4) {
          setTimeout(() => {
            setMessages([{ role: "bot", content: "Hello! How can I assist you today?" }])
          }, 2000)
        }
      }, 1500)
    }, 5000)

    return () => clearInterval(demoInterval)
  }, [currentBotResponse, messages.length])

  return (
    <section id="demo" className="section-padding pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Experience Sorvx AI Chat
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Intelligent conversations powered by Sorvx-S2-70B Core model.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="bg-primary p-4 text-white flex items-center">
              <div className="h-3 w-3 rounded-full bg-green-400 mr-2"></div>
              <span className="font-medium">Sorvx AI Chat</span>
            </div>

            <div className="h-96 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-900">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: message.role === "user" ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`chat-bubble ${
                      message.role === "user" ? "chat-bubble-user" : "chat-bubble-bot"
                    } ${message.role === "user" ? "dark:bg-purple-900/30" : "dark:bg-gray-700"} dark:text-white`}
                  >
                    {message.content}
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="chat-bubble chat-bubble-bot dark:bg-gray-700 flex items-center space-x-1"
                  >
                    <div className="h-2 w-2 bg-gray-400 rounded-full animate-pulse"></div>
                    <div
                      className="h-2 w-2 bg-gray-400 rounded-full animate-pulse"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="h-2 w-2 bg-gray-400 rounded-full animate-pulse"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

