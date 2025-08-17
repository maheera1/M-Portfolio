"use client"

import { ArrowUp, Github, Instagram, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-black dark:bg-gradient-to-r dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 border-t border-gray-800 dark:border-slate-700 py-4 md:py-6 dark-transition">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative space-y-4 md:space-y-0">
        {/* Copyright */}
        <div className="text-gray-300 dark:text-gray-400 text-sm md:text-base order-2 md:order-1">
          © 2025 Maheera Ashfaq
        </div>

        {/* Scroll to Top Arrow */}
        <button
          onClick={scrollToTop}
          className="order-1 md:order-2 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 md:-translate-y-2 p-3 rounded-full bg-gray-800 dark:bg-slate-700/80 dark:backdrop-blur-sm hover:bg-gray-700 dark:hover:bg-slate-600/80 transition-colors group shadow-md border border-gray-700 dark:border-slate-600"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 md:w-5 md:h-5 text-gray-300 dark:text-gray-400 group-hover:text-white dark:group-hover:text-cyan-400 transition-colors" />
        </button>

        {/* Social Links */}
        <div className="flex space-x-3 md:space-x-4 order-3">
          <a
            href="mailto:maheeraashfaq648@gmail.com"
            className="p-2 rounded-full bg-gray-800 dark:bg-slate-700/80 dark:backdrop-blur-sm hover:bg-red-600 dark:hover:bg-red-500/80 transition-colors group border border-gray-700 dark:border-slate-600"
            aria-label="Email"
          >
            <Mail className="w-4 h-4 md:w-5 md:h-5 text-gray-300 dark:text-gray-400 group-hover:text-white transition-colors" />
          </a>
          <a
            href="https://www.linkedin.com/in/maheera-ashfaq-533b43278/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-gray-800 dark:bg-slate-700/80 dark:backdrop-blur-sm hover:bg-blue-600 dark:hover:bg-blue-500/80 transition-colors group border border-gray-700 dark:border-slate-600"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-gray-300 dark:text-gray-400 group-hover:text-white transition-colors" />
          </a>
          <a
            href="https://github.com/maheera1"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-gray-800 dark:bg-slate-700/80 dark:backdrop-blur-sm hover:bg-gray-600 dark:hover:bg-gray-500/80 transition-colors group border border-gray-700 dark:border-slate-600"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4 md:w-5 md:h-5 text-gray-300 dark:text-gray-400 group-hover:text-white transition-colors" />
          </a>
          <a
            href="https://www.instagram.com/m.aheera_/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-gray-800 dark:bg-slate-700/80 dark:backdrop-blur-sm hover:bg-pink-600 dark:hover:bg-pink-500/80 transition-colors group border border-gray-700 dark:border-slate-600"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4 md:w-5 md:h-5 text-gray-300 dark:text-gray-400 group-hover:text-white transition-colors" />
          </a>
        </div>
      </div>
    </footer>
  )
}
