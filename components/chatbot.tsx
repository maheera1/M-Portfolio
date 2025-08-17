"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm Maheera's AI assistant. Ask me anything about her projects, skills, experience, or background! 🚀",
      isBot: true,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

    // Projects
    if (message.includes("project") || message.includes("archimorph") || message.includes("brainbox")) {
      if (message.includes("archimorph")) {
        return "archiMorph is Maheera's Final Year Project - an AI-powered system that generates 2D interior floor plans from natural language prompts! It uses GANs, VAEs, and GNNs with Next.js, Python, PyTorch, and Flask. The system integrates Google Maps and weather data for contextual layout generation. Pretty impressive, right? 🏗️"
      }
      if (message.includes("brainbox")) {
        return "BrainBox is Maheera's collaborative learning hub built with the MERN stack! It features role-based access for students, teachers, and admins, with Google Drive and Zoom integration. It's a full-stack education platform that makes learning seamless. 📚"
      }
      return "Maheera has worked on some amazing projects! Her standout ones include archiMorph (AI floor plan generator), BrainBox (learning platform), PawPrint (dog breed classifier), and several other AI/ML projects. She's built everything from weather dashboards to movie recommendation systems! Want to know about a specific project? 💻"
    }

    // Skills
    if (message.includes("skill") || message.includes("technology") || message.includes("programming")) {
      return "Maheera is a full-stack powerhouse! 💪 Her tech stack includes:\n\n🔹 Frontend: React, Next.js, HTML/CSS, JavaScript, Tailwind CSS\n🔹 Backend: Node.js, Python, Flask, ASP.NET\n🔹 AI/ML: PyTorch, CNNs, GANs, Transfer Learning\n🔹 Tools: Docker, Git, MongoDB, Figma\n🔹 Design: UI/UX, Graphic Design, Adobe Suite\n\nShe's also exploring the intersection of AI and web development!"
    }

    // Experience
    if (message.includes("experience") || message.includes("work") || message.includes("job")) {
      return "Maheera has diverse experience! 🌟\n\n• Currently a Freelance Online Tutor on Preply (2025-Present)\n• Business Development Manager Intern at Inventiosoft (2024) - secured a $100K project!\n• Board Member & Graphic Designer at Share and Care Foundation NGO\n• Software Engineering student at FAST-NUCES\n\nShe's gained skills in proposal writing, client communication, project scoping, and leadership!"
    }

    // Education
    if (message.includes("education") || message.includes("university") || message.includes("degree")) {
      return "Maheera is pursuing her Bachelor of Science in Software Engineering at FAST-NUCES (National University of Computing and Emerging Sciences) in Islamabad, Pakistan. She's been there since 2021 and is expected to graduate soon! She also completed her A-Levels at Lahore Grammar School. 🎓"
    }

    // About/Personal
    if (message.includes("about") || message.includes("who") || message.includes("background")) {
      return "Maheera is a passionate Software Engineer, full-stack developer, and AI enthusiast! 🚀 She loves building fast, responsive websites with clean code and beautiful interfaces. When she's not coding, she enjoys graphic design, photography, and visual storytelling. She's currently open to new opportunities in web development and creative tech!"
    }

    // Contact
    if (message.includes("contact") || message.includes("email") || message.includes("reach")) {
      return "You can reach Maheera at:\n📧 maheeraashfaq648@gmail.com\n📱 +92 306 8966293\n💼 LinkedIn: linkedin.com/in/maheera-ashfaq-533b43278/\n🐙 GitHub: github.com/maheera1\n\nShe's always excited to connect with fellow developers and potential collaborators!"
    }

    // Location
    if (message.includes("location") || message.includes("where") || message.includes("pakistan")) {
      return "Maheera is based in Rawalpindi, Pakistan! 🇵🇰 She's studying in Islamabad and is open to both local and remote opportunities worldwide."
    }

    // Achievements
    if (message.includes("achievement") || message.includes("award") || message.includes("accomplishment")) {
      return "Maheera has some impressive achievements! 🏆\n\n• Scholarship recipient during A-Levels (2019-2021)\n• 51st position nationwide in ISMO Math Competition (2013)\n• Successfully secured a $100K project during her internship\n• Active in university organizations and NGO work\n\nShe's always striving for excellence!"
    }

    // Default for unrelated questions
    return "I'm Maheera's portfolio assistant! 🤖 I'm here to tell you all about her amazing projects, skills, experience, and background. I can't help with unrelated topics, but I'd love to share more about Maheera's journey as a Software Engineer! What would you like to know about her? 💫"
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(
      () => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: getBotResponse(inputValue),
          isBot: true,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-40 ${
          isOpen ? "hidden" : "flex"
        } items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white`}
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 md:w-96 h-96 bg-white dark:bg-gray-800 rounded-lg shadow-2xl z-50 flex flex-col border border-gray-200 dark:border-gray-700">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
            <div className="flex items-center space-x-2">
              <Bot size={20} />
              <span className="font-semibold">Maheera's AI Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded-full p-1 transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.isBot
                      ? "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                      : "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.isBot && <Bot size={16} className="mt-1 flex-shrink-0" />}
                    {!message.isBot && <User size={16} className="mt-1 flex-shrink-0" />}
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Bot size={16} />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about Maheera's projects, skills..."
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
