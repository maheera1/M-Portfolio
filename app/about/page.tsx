"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import Chart from "chart.js/auto"

export default function AboutPage() {
  const barChartRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Bar Chart with original pastel colors and animations
    if (barChartRef.current) {
      const barCtx = barChartRef.current.getContext("2d")
      if (barCtx) {
        new Chart(barCtx, {
          type: "bar",
          data: {
            labels: ["JavaScript", "Python", "React/MERN", "HTML/CSS", "C++", "Java", "Figma", "Docker"],
            datasets: [
              {
                label: "Skill Level (%)",
                data: [90, 85, 95, 95, 80, 75, 85, 70],
                backgroundColor: [
                  "#ffb3ba", // Light pink
                  "#ffdfba", // Light peach
                  "#ffffba", // Light yellow
                  "#baffc9", // Light green
                  "#bae1ff", // Light blue
                  "#e1baff", // Light purple
                  "#ffb3e6", // Light magenta
                  "#c9ffba", // Light mint
                ],
                borderColor: ["#ff7f7f", "#ffbf7f", "#ffff7f", "#7fff92", "#7fc2ff", "#c27fff", "#ff7fcc", "#92ff7f"],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                callbacks: {
                  label: (context) => context.dataset.label + ": " + context.parsed.y + "%",
                },
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                grid: {
                  color: "#f0f0f0",
                },
                ticks: {
                  callback: (value) => value + "%",
                },
              },
              x: {
                grid: {
                  display: false,
                },
                ticks: {
                  maxRotation: 45,
                },
              },
            },
            animation: {
              duration: 2000,
              delay: (context) => context.dataIndex * 200,
            },
            elements: {
              bar: {
                borderWidth: 2,
              },
            },
          },
        })
      }
    }
  }, [])

  return (
    <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 min-h-screen dark-transition relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/10 dark:bg-cyan-400/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-400/20 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-pink-400/10 dark:bg-pink-400/20 rounded-full blur-3xl animate-float-medium"></div>
      </div>

      {/* About Section */}
      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-2 animate-fade-in">about.</h1>
            <p className="text-gray-500 dark:text-gray-300 text-lg md:text-xl font-light animate-slide-up">
              I am a Software Engineer
            </p>
          </div>

          {/* Content Grid - ORIGINAL DESCRIPTION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mb-8 md:mb-12">
            {/* Text Content - LEFT */}
            <div className="animate-slide-right">
              <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg leading-relaxed">
                Hi, I'm Maheera, a full-stack web developer, AI enthusiast, and Graphic designer (part time). I love
                building fast, responsive websites with clean code and beautiful interfaces. Whether it's crafting
                user-friendly UI in Figma or solving backend problems with Node.js, I enjoy working across the entire
                stack. When I'm not coding or designing, you'll find me exploring visual storytelling through
                photography and poster design. I'm currently open to new opportunities in web development, creative
                tech, or anything that challenges me to grow.
              </p>
            </div>

            {/* Image - RIGHT */}
            <div className="relative flex justify-center animate-slide-left">
              {/* Background Highlight */}
              <div className="absolute -inset-3 bg-gradient-to-br from-red-100 via-pink-50 to-purple-100 dark:from-purple-500/20 dark:via-pink-500/20 dark:to-red-500/20 rounded-2xl transform rotate-3 opacity-60 animate-pulse"></div>
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-100 via-cyan-50 to-teal-100 dark:from-cyan-500/20 dark:via-blue-500/20 dark:to-teal-500/20 rounded-2xl transform -rotate-2 opacity-40 animate-pulse"></div>

              {/* Image Container */}
              <div className="relative bg-white dark:bg-slate-800/50 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <Image
                  src="/images/about-photo.jpeg"
                  alt="Maheera Ashfaq"
                  width={250}
                  height={300}
                  className="w-auto h-64 md:h-80 object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Education Section - WITH BIGGER STATIC FAST LOGO */}
      <div className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm py-8 md:py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-black dark:text-white mb-8 md:mb-12 animate-fade-in">
              Education
            </h2>
            <div className="bg-gray-50 dark:bg-slate-700/50 dark:backdrop-blur-sm rounded-lg p-6 md:p-8 animate-slide-up hover:shadow-lg transition-shadow duration-300 border border-gray-200/50 dark:border-slate-600/50">
              <div className="flex items-start">
                {/* FAST University Logo - BIGGER AND STATIC */}
                <div className="mr-4 mt-1 flex-shrink-0">
                  <Image
                    src="/images/fast-logo.png"
                    alt="FAST University Logo"
                    width={40}
                    height={40}
                    className="w-10 h-10"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div className="mb-2 md:mb-0">
                      <h3 className="text-lg md:text-xl font-semibold text-black dark:text-white mb-2">
                        Bachelor of Science in Software Engineering
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-2">
                        National University of Computing and Emerging Sciences, Islamabad
                      </p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 italic text-sm md:text-base">2021 - Present</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Skills List - WITH STAR ANIMATIONS */}
      <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 py-8 md:py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-black dark:text-white mb-8 md:mb-12 text-center animate-fade-in">
              Technical Skills
            </h2>

            {/* Programming Languages */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4 text-center">
                Programming Languages
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { name: "C++", icon: "⚡", color: "from-blue-400 to-blue-600" },
                  { name: "Java", icon: "☕", color: "from-orange-400 to-red-500" },
                  { name: "Python", icon: "🐍", color: "from-yellow-400 to-blue-500" },
                  { name: "JavaScript", icon: "⚡", color: "from-yellow-300 to-yellow-600" },
                  { name: "HTML", icon: "🌐", color: "from-orange-400 to-orange-600" },
                  { name: "CSS", icon: "🎨", color: "from-blue-400 to-purple-500" },
                ].map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`bg-gradient-to-br ${skill.color} p-4 rounded-xl text-white text-center transform hover:scale-105 transition-all duration-300 animate-bounce-in shadow-lg hover:shadow-xl relative overflow-hidden group cursor-pointer`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Star particles on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(8)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-white rounded-full animate-star-burst"
                          style={{
                            left: `${20 + Math.random() * 60}%`,
                            top: `${20 + Math.random() * 60}%`,
                            animationDelay: `${i * 100}ms`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="text-2xl mb-2 relative z-10">{skill.icon}</div>
                    <div className="font-semibold text-sm relative z-10">{skill.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frameworks & Libraries */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4 text-center">
                Frameworks & Libraries
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "React", icon: "⚛️", color: "from-blue-400 to-cyan-500" },
                  { name: "Next.js", icon: "▲", color: "from-gray-700 to-black" },
                  { name: "MERN", icon: "🔥", color: "from-green-400 to-green-600" },
                  { name: "jQuery", icon: "💫", color: "from-blue-500 to-indigo-600" },
                  { name: "JavaFX", icon: "🖥️", color: "from-purple-400 to-purple-600" },
                  { name: "ASP.Net", icon: "🔷", color: "from-blue-600 to-purple-600" },
                  { name: "Spring Boot", icon: "🍃", color: "from-green-500 to-green-700" },
                  { name: "Flask", icon: "🌶️", color: "from-gray-600 to-gray-800" },
                ].map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`bg-gradient-to-br ${skill.color} p-4 rounded-xl text-white text-center transform hover:scale-105 transition-all duration-300 animate-bounce-in shadow-lg hover:shadow-xl relative overflow-hidden group cursor-pointer`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Light rays on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute bg-white/30 animate-light-ray"
                          style={{
                            width: "2px",
                            height: "100%",
                            left: `${15 + i * 15}%`,
                            transformOrigin: "center",
                            animationDelay: `${i * 150}ms`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="text-2xl mb-2 relative z-10">{skill.icon}</div>
                    <div className="font-semibold text-sm relative z-10">{skill.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Technologies */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4 text-center">
                Tools & Technologies
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Git", icon: "📝", color: "from-orange-400 to-red-500" },
                  { name: "Docker", icon: "🐳", color: "from-blue-500 to-blue-700" },
                  { name: "Figma", icon: "🎨", color: "from-purple-400 to-pink-500" },
                  { name: "Postman", icon: "📮", color: "from-orange-500 to-orange-700" },
                ].map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`bg-gradient-to-br ${skill.color} p-4 rounded-xl text-white text-center transform hover:scale-105 transition-all duration-300 animate-bounce-in shadow-lg hover:shadow-xl relative overflow-hidden group cursor-pointer`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Sparkle effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-white rounded-full animate-sparkle"
                          style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${i * 200}ms`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="text-2xl mb-2 relative z-10">{skill.icon}</div>
                    <div className="font-semibold text-sm relative z-10">{skill.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Databases */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4 text-center">Databases</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "MongoDB", icon: "🍃", color: "from-green-500 to-green-700" },
                  { name: "SQL Server", icon: "🗄️", color: "from-blue-600 to-blue-800" },
                  { name: "MySQL", icon: "🐬", color: "from-blue-500 to-teal-600" },
                ].map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`bg-gradient-to-br ${skill.color} p-4 rounded-xl text-white text-center transform hover:scale-105 transition-all duration-300 animate-bounce-in shadow-lg hover:shadow-xl relative overflow-hidden group cursor-pointer`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/10 rounded-xl animate-pulse"></div>
                    <div className="text-2xl mb-2 relative z-10">{skill.icon}</div>
                    <div className="font-semibold text-sm relative z-10">{skill.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Operating Systems & Office */}
            <div>
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4 text-center">
                Operating Systems & Office
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Ubuntu", icon: "🐧", color: "from-orange-500 to-red-600" },
                  { name: "Windows", icon: "🪟", color: "from-blue-500 to-blue-700" },
                  { name: "MS Office", icon: "📊", color: "from-blue-600 to-indigo-700" },
                ].map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`bg-gradient-to-br ${skill.color} p-4 rounded-xl text-white text-center transform hover:scale-105 transition-all duration-300 animate-bounce-in shadow-lg hover:shadow-xl relative overflow-hidden group cursor-pointer`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Ripple effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-white/20 rounded-full animate-ripple"></div>
                    </div>
                    <div className="text-2xl mb-2 relative z-10">{skill.icon}</div>
                    <div className="font-semibold text-sm relative z-10">{skill.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pie Chart Section - UPDATED CONTENT (REMOVED SWEARING AT GPT) */}
      <div className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm py-8 md:py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8">
              {/* Designer Skills - LEFT */}
              <div className="text-left flex-1 lg:text-right lg:pr-4 animate-slide-right">
                <h3 className="text-xl md:text-2xl font-semibold text-black dark:text-white mb-6">Part Designer</h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm md:text-base">
                  <li className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-300">
                    UI, UX
                  </li>
                  <li className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300">
                    Graphic Design
                  </li>
                  <li className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                    Illustration
                  </li>
                </ul>
              </div>

              {/* Pie Chart - CENTER */}
              <div className="flex justify-center items-center flex-shrink-0 animate-spin-slow">
                <div className="relative w-64 h-64 md:w-80 md:h-80 hover:scale-110 transition-transform duration-500">
                  <Image
                    src="/images/pie-chart.png"
                    alt="Design vs Code pie chart"
                    width={320}
                    height={320}
                    className="w-full h-full object-contain drop-shadow-lg"
                  />
                </div>
              </div>

              {/* Coder Skills - RIGHT - UPDATED (REMOVED SWEARING AT GPT) */}
              <div className="text-left flex-1 lg:pl-4 animate-slide-left">
                <h3 className="text-xl md:text-2xl font-semibold text-black dark:text-white mb-6">Part Coder</h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm md:text-base">
                  <li className="hover:text-green-600 dark:hover:text-green-400 transition-colors duration-300">
                    Full Stack Development (MERN)
                  </li>
                  <li className="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors duration-300">
                    HTML/CSS, Javascript
                  </li>
                  <li className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                    Python, C++
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Chart Section - ORIGINAL COLORS */}
      <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 py-8 md:py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-black dark:text-white mb-8 md:mb-12 animate-fade-in">
              Technical Proficiency
            </h2>
            <div className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm rounded-lg p-4 md:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 animate-slide-up border border-gray-200/50 dark:border-slate-600/50">
              <div className="h-64 md:h-96">
                <canvas ref={barChartRef} className="drop-shadow-md"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
