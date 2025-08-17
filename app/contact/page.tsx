"use client"

import type React from "react"

import { useState } from "react"
import { Send, CheckCircle, AlertCircle } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("https://formspree.io/f/mldnwaaq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setShowConfirmation(true)
        setFormData({ name: "", email: "", subject: "", message: "" })

        // Hide confirmation after 5 seconds
        setTimeout(() => {
          setShowConfirmation(false)
        }, 5000)
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 min-h-screen dark-transition relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/10 dark:bg-cyan-400/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-400/20 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-pink-400/10 dark:bg-pink-400/20 rounded-full blur-3xl animate-float-medium"></div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 md:mb-12 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4 animate-fade-in">
              Get in Touch
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl animate-slide-up">
              I'd love to hear from you! Send me a message and I'll get back to you as soon as possible.
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm rounded-xl shadow-lg p-6 md:p-8 border border-gray-200/50 dark:border-slate-600/50 animate-slide-up hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-purple-400/5 to-pink-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="animate-slide-right">
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 dark:bg-slate-700/50 dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-cyan-400 focus:border-transparent transition-all duration-300 hover:shadow-md"
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="animate-slide-left">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 dark:bg-slate-700/50 dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-cyan-400 focus:border-transparent transition-all duration-300 hover:shadow-md"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="animate-slide-up">
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 dark:bg-slate-700/50 dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-cyan-400 focus:border-transparent transition-all duration-300 hover:shadow-md"
                  placeholder="What's this about?"
                />
              </div>

              {/* Message */}
              <div className="animate-slide-up">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 dark:bg-slate-700/50 dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-cyan-400 focus:border-transparent transition-all duration-300 resize-vertical hover:shadow-md"
                  placeholder="Tell me about your project, question, or just say hello!"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center animate-bounce-in">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center space-x-2 bg-black dark:bg-slate-700 text-white px-8 py-3 rounded-lg hover:bg-gray-800 dark:hover:bg-slate-600 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 hover:shadow-lg relative overflow-hidden group"
                >
                  {/* Button glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>

                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </button>
              </div>

              {/* Error Message */}
              {submitStatus === "error" && (
                <div className="flex items-center justify-center space-x-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg animate-slide-up">
                  <AlertCircle size={20} />
                  <span>Something went wrong. Please try again or email me directly.</span>
                </div>
              )}
            </form>

            {/* Sparkle effects on form hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-blue-400 dark:bg-cyan-400 rounded-full animate-sparkle"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    top: `${10 + Math.random() * 80}%`,
                    animationDelay: `${i * 250}ms`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-8 md:mt-12 text-center animate-fade-in">
            <p className="text-gray-600 dark:text-gray-400 mb-4">Or reach out to me directly:</p>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-8">
              <a
                href="mailto:maheeraashfaq648@gmail.com"
                className="text-black dark:text-cyan-400 font-semibold hover:underline transition-all duration-300 hover:scale-105"
              >
                maheeraashfaq648@gmail.com
              </a>
              <span className="hidden md:block text-gray-400">|</span>
              <a
                href="tel:+923068966293"
                className="text-black dark:text-cyan-400 font-semibold hover:underline transition-all duration-300 hover:scale-105"
              >
                +92 306 8966293
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Success Confirmation Popup */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 md:p-8 max-w-md w-full mx-4 text-center border border-gray-200/50 dark:border-slate-600/50 animate-bounce-in relative overflow-hidden group">
            {/* Success glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>

            <div className="mb-4 relative z-10">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto animate-bounce" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 relative z-10">
              Message Sent Successfully!
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 relative z-10">
              Thank you for reaching out! I'll get back to you as soon as possible.
            </p>
            <button
              onClick={() => setShowConfirmation(false)}
              className="bg-black dark:bg-slate-700 text-white px-6 py-2 rounded-lg hover:bg-gray-800 dark:hover:bg-slate-600 transition-all duration-300 relative z-10 hover:scale-105"
            >
              Close
            </button>

            {/* Celebration sparkles */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-green-400 rounded-full animate-sparkle"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 150}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
