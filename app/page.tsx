"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Sparkles, Code, Zap, Star, Cpu, Database, Globe } from "lucide-react"

export default function HomePage() {
  const [mouseX, setMouseX] = useState(50)
  const [isHovering, setIsHovering] = useState(false)
  const [currentProject, setCurrentProject] = useState(0)

  // Featured projects for carousel - SIMPLIFIED
  const featuredProjects = [
    {
      title: "archiMorph",
      image: "/images/archimorph-logo-new.jpeg",
      github: "https://github.com/maheera1/FYP_Project",
    },
    {
      title: "BrainBox",
      image: "/images/brainbox-logo.jpeg",
      github: "https://github.com/maheera1/BrainBoxproject",
    },
    {
      title: "PawPrint",
      image: "/images/dog-classifier.png",
      github: "https://github.com/maheera1/DogBreedClassification",
    },
    {
      title: "Weather Dashboard",
      image: "/images/weather-icon.jpeg",
      github: "https://github.com/maheera1/WeatherBot",
    },
    {
      title: "Movie Recommender",
      image: "/images/movie-recommendation.jpeg",
      github: "https://github.com/maheera1/Movie-Recommendation-System",
    },
    {
      title: "Health Analytics",
      image: "/images/health-analytics.jpeg",
      github: "https://github.com/maheera1/Health-Analytics-and-Reporting-Service-",
    },
  ]

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isHovering) {
        const container = document.getElementById("hero-container")
        if (container) {
          const rect = container.getBoundingClientRect()
          const x = ((e.clientX - rect.left) / rect.width) * 100
          setMouseX(Math.max(0, Math.min(100, x)))
        }
      }
    }

    document.addEventListener("mousemove", handleMouseMove)
    return () => document.removeEventListener("mousemove", handleMouseMove)
  }, [isHovering])

  // Auto-scroll projects
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % featuredProjects.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [featuredProjects.length])

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % featuredProjects.length)
  }

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length)
  }

  const getVisibleProjects = () => {
    const projects = []
    for (let i = 0; i < 3; i++) {
      const index = (currentProject + i) % featuredProjects.length
      projects.push({ ...featuredProjects[index], displayIndex: i })
    }
    return projects
  }

  return (
    <div className="bg-gray-100 dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 dark-transition relative overflow-hidden">
      {/* Enhanced Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/10 dark:bg-cyan-400/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-400/20 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-pink-400/10 dark:bg-pink-400/20 rounded-full blur-3xl animate-float-medium"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-green-400/10 dark:bg-green-400/20 rounded-full blur-2xl animate-float-fast"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-yellow-400/10 dark:bg-yellow-400/20 rounded-full blur-2xl animate-float-diagonal"></div>
      </div>

      {/* Enhanced Floating Icons */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-20 left-10 w-6 h-6 text-blue-400/30 dark:text-cyan-400/50 animate-pulse-slow animate-float-up" />
        <Code className="absolute top-40 right-20 w-8 h-8 text-purple-400/30 dark:text-purple-400/50 animate-bounce-slow animate-rotate-slow" />
        <Zap className="absolute bottom-40 left-20 w-5 h-5 text-pink-400/30 dark:text-pink-400/50 animate-ping-slow animate-float-diagonal" />
        <Star className="absolute bottom-20 right-40 w-4 h-4 text-indigo-400/30 dark:text-indigo-400/50 animate-pulse-slow animate-float-up" />
        <Cpu className="absolute top-60 left-1/3 w-6 h-6 text-green-400/30 dark:text-green-400/50 animate-spin-slow" />
        <Database className="absolute bottom-60 right-1/3 w-5 h-5 text-orange-400/30 dark:text-orange-400/50 animate-bounce-slow" />
        <Globe className="absolute top-1/2 right-10 w-7 h-7 text-teal-400/30 dark:text-teal-400/50 animate-pulse-slow animate-float-circular" />
      </div>

      {/* Moving Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 dark:bg-cyan-400/30 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Container - KEEPING WHITE */}
      <div
        id="hero-container"
        className="w-full h-[400px] md:h-[600px] bg-white relative overflow-hidden cursor-crosshair z-10"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false)
          setMouseX(50)
        }}
      >
        {/* Designer Side - Background Layer */}
        <div className="absolute inset-0">
          <Image
            src="/images/designer-bg.png"
            alt="Designer illustration"
            fill
            className="object-contain object-center"
            priority
          />

          {/* Designer Text - ORIGINAL */}
          <div
            className="absolute left-4 md:left-12 top-1/3 transform -translate-y-1/2 z-10"
            style={{
              clipPath: `polygon(0% 0%, ${mouseX}% 0%, ${mouseX}% 100%, 0% 100%)`,
            }}
          >
            <h1 className="text-2xl md:text-4xl font-bold text-black mb-2 md:mb-3">DESIGNER</h1>
            <p className="text-xs md:text-sm text-gray-700 max-w-xs leading-relaxed">
              UI designer by structure, graphic artist by heart
              <br />— illustrator to my playground.
            </p>
          </div>
        </div>

        {/* Coder Side - Clipped Layer */}
        <div
          className="absolute inset-0 bg-white transition-all duration-300 ease-out"
          style={{
            clipPath: `polygon(${mouseX}% 0%, 100% 0%, 100% 100%, ${mouseX}% 100%)`,
          }}
        >
          <Image
            src="/images/coder-photo.jpeg"
            alt="Real photo"
            fill
            className="object-contain object-center"
            priority
          />

          {/* Coder Text - ORIGINAL */}
          <div className="absolute right-4 md:right-12 top-1/3 transform -translate-y-1/2 z-20">
            <h1 className="text-2xl md:text-4xl font-bold text-black mb-2 md:mb-3 text-right">{"<CODER>"}</h1>
            <div className="text-xs md:text-sm text-gray-700 max-w-xs text-right leading-relaxed">
              <p>
                Building web apps front to back, and exploring
                <br />
                the frontiers of artificial intelligence
              </p>
            </div>
          </div>

          {/* Code Snippet - Bottom Right - ORIGINAL */}
          <div className="absolute right-4 md:right-12 bottom-4 md:bottom-12 z-30">
            <div className="text-gray-600 font-mono text-xs leading-relaxed">
              <div>{"<body>"}</div>
              <div className="ml-2">{'<div class="hero-container">'}</div>
              <div className="ml-4">{'<div class="left-side">'}</div>
              <div className="ml-6">{"<h1>I design beautiful, intuitive user"}</div>
              <div className="ml-8">{"experiences.</h1>"}</div>
              <div className="ml-6">{"<p>Crafting visuals with empathy and"}</div>
              <div className="ml-8">{"elegance.</p>"}</div>
              <div className="ml-4">{"</div>"}</div>
            </div>
          </div>
        </div>

        {/* Split Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-black/30 transition-all duration-300 ease-out z-40"
          style={{ left: `${mouseX}%` }}
        />
      </div>

      {/* Featured Projects Section - SIMPLIFIED CARDS */}
      <div className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm py-8 md:py-12 dark-transition relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-2 animate-fade-in">
                Featured Projects
              </h2>
              <p className="text-gray-600 dark:text-gray-300">Showcasing innovative solutions</p>
            </div>

            {/* Project Carousel - SIMPLIFIED */}
            <div className="relative">
              <div className="overflow-hidden">
                <div className="flex transition-transform duration-500 ease-in-out">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full">
                    {getVisibleProjects().map((project, index) => (
                      <div
                        key={`${project.title}-${index}`}
                        className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700/50 dark:to-slate-800/50 dark:backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 dark-transition border border-gray-200/50 dark:border-slate-600/50 animate-float-subtle"
                        style={{ animationDelay: `${index * 200}ms` }}
                      >
                        {/* Project Image - FULL FIT */}
                        <div className="relative mb-3 overflow-hidden rounded-lg">
                          <div className="aspect-square bg-white dark:bg-slate-600/50 group-hover:bg-gradient-to-br group-hover:from-blue-50 group-hover:to-purple-50 dark:group-hover:from-slate-600 dark:group-hover:to-slate-700 transition-all duration-300">
                            <Image
                              src={project.image || "/placeholder.svg"}
                              alt={project.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          {/* Animated Glow Effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-purple-400/30 to-pink-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg animate-shimmer"></div>
                        </div>

                        {/* Project Title - ONLY NAME */}
                        <div className="text-center">
                          <h3 className="text-lg font-bold text-black dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-cyan-400 dark:group-hover:to-purple-400 transition-all duration-300">
                            {project.title}
                          </h3>
                        </div>

                        {/* Animated Border */}
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10 animate-gradient-shift"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enhanced Navigation Arrows */}
              <button
                onClick={prevProject}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-125 border border-gray-200/50 dark:border-slate-600/50 z-10 group animate-pulse-gentle"
              >
                <ChevronLeft
                  size={20}
                  className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors"
                />
              </button>
              <button
                onClick={nextProject}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/90 dark:bg-slate-700/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-125 border border-gray-200/50 dark:border-slate-600/50 z-10 group animate-pulse-gentle"
              >
                <ChevronRight
                  size={20}
                  className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors"
                />
              </button>

              {/* Enhanced Project Indicators */}
              <div className="flex justify-center mt-6 space-x-3">
                {featuredProjects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentProject(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-500 ${
                      index === currentProject
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 scale-150 animate-pulse"
                        : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 hover:scale-125"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Enhanced See More Button */}
            <div className="text-center mt-8 md:mt-10">
              <Link
                href="/projects"
                className="group inline-block bg-gradient-to-r from-black to-gray-800 dark:from-slate-700 dark:to-slate-600 text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-500 font-medium transform hover:scale-110 border border-gray-800 dark:border-slate-500 animate-float-gentle"
              >
                <span className="group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  See More
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
