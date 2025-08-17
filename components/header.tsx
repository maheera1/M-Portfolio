"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, Download, Moon, Sun } from "lucide-react"
import { useTheme } from "./theme-provider"

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const navItems = [
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "Contact", href: "/contact" },
  ]

  const handleResumeDownload = () => {
    // Direct Google Drive download link
    const googleDriveDirectLink = "https://drive.google.com/uc?export=download&id=1lq30TF5lUzTNL6IQncKrZ6xu8xzNyCOd"

    const link = document.createElement("a")
    link.href = googleDriveDirectLink
    link.download = "Maheera_Ashfaq_Resume_2025.pdf"
    link.target = "_blank"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <header className="bg-black text-white p-4 border-b border-gray-800">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity flex items-center space-x-3">
          <Image src="/images/logo.png" alt="Logo" width={48} height={48} className="md:w-16 md:h-16" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-white hover:text-blue-400 transition-colors pb-1 font-mono ${
                pathname === item.href
                  ? "border-b-2 border-blue-400"
                  : "border-b-2 border-transparent hover:border-blue-400"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Resume Button */}
          <button
            onClick={handleResumeDownload}
            className="inline-flex items-center space-x-2 bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            <span>Resume</span>
            <Download size={16} />
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 pb-4">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-white hover:text-blue-400 transition-colors pb-1 font-mono ${
                  pathname === item.href ? "border-b-2 border-blue-400" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <div className="flex items-center space-x-4 pt-2">
              {/* Mobile Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              {/* Mobile Resume Button */}
              <button
                onClick={() => {
                  handleResumeDownload()
                  setIsMenuOpen(false)
                }}
                className="inline-flex items-center space-x-2 bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                <span>Resume</span>
                <Download size={16} />
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
