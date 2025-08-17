"use client"

import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

export default function ProjectsPage() {
  const projects = [
    {
      title: "archiMorph – AI Floor Plan Generator",
      status: "ongoing",
      isFYP: true,
      techStack: "GANs, VAEs, GNNs, Next.js, Python, PyTorch, Flask",
      description:
        "An AI-powered system that generates 2D interior floor plans from scratch using deep learning (GANs, VAEs, GNNs). Integrates external APIs like Google Maps and weather data for contextual layout generation.",
      github: "https://github.com/maheera1/FYP_Project",
      image: "/images/archimorph-logo-new.jpeg",
      hasImage: true,
    },
    {
      title: "BrainBox – A Collaborative Learning Hub",
      techStack: "MERN Stack, OAuth, Google Drive API, Zoom API",
      description:
        "A full-stack education platform offering role-based access for students, teachers, and admins. Features integration with Google Drive and Zoom for seamless collaboration.",
      github: "https://github.com/maheera1/BrainBoxproject",
      image: "/images/brainbox-logo.jpeg",
      hasImage: true,
    },
    {
      title: "WeatherBot – Real-Time Weather Updates",
      techStack: "HTML, CSS, OpenWeatherMap API, Bot API",
      description:
        "A lightweight weather bot that provides users with real-time weather updates for any city via an automated chat interface.",
      github: "https://github.com/maheera1/WeatherBot",
      image: "/images/weather-icon.jpeg",
      hasImage: true,
    },
    {
      title: "Movie Recommendation System",
      subtitle: "(Backend Only)",
      techStack: "MongoDB, Express.js, Node.js",
      description:
        "A backend-only movie recommender built using content-based filtering. Users get movie suggestions based on similarity in genres and descriptions.",
      github: "https://github.com/maheera1/Movie-Recommendation-System",
      image: "/images/movie-recommendation.jpeg",
      hasImage: true,
    },
    {
      title: "PawPrint – AI Dog Breed Classifier",
      techStack: "Python, Flask, CNNs, Transfer Learning, Deep Learning",
      description:
        "An image classifier using convolutional neural networks to detect and identify dog breeds with high accuracy using transfer learning techniques.",
      github: "https://github.com/maheera1/DogBreedClassification",
      image: "/images/dog-classifier.png",
      hasImage: true,
    },
    {
      title: "Health Analytics and Reporting Service",
      techStack: "React, Tailwind CSS, Node.js, Express.js, React Vite",
      description:
        "A data-driven web app to upload patient data (CSV), visualize analytics, and auto-generate PDF reports with insights.",
      github: "https://github.com/maheera1/Health-Analytics-and-Reporting-Service-",
      image: "/images/health-analytics.jpeg",
      hasImage: true,
    },
    {
      title: "Feature Selection using Genetic Algorithm",
      techStack: "Python, Scikit-learn, Genetic Algorithm, Machine Learning",
      description:
        "Implements a Genetic Algorithm to optimize feature selection for machine learning models, improving accuracy and performance.",
      github: "https://github.com/maheera1/FeatureSelectionUsingGA",
      image: "/images/genetic-algorithm.jpeg",
      hasImage: true,
    },
  ]

  return (
    <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 min-h-screen dark-transition relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/10 dark:bg-cyan-400/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-400/20 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-pink-400/10 dark:bg-pink-400/20 rounded-full blur-3xl animate-float-medium"></div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-2 animate-fade-in">
              projects.
            </h1>
            <p className="text-gray-500 dark:text-gray-300 text-lg md:text-xl font-light animate-slide-up">
              Building innovative solutions
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-slate-600/50 p-6 animate-slide-up group relative overflow-hidden"
                style={{
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1), 0 4px 10px rgba(0,0,0,0.05)",
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-purple-400/10 to-pink-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>

                {/* Project Header with Circular Image */}
                <div className="flex items-start gap-4 mb-4 relative z-10">
                  {/* Circular Image */}
                  <div className="flex-shrink-0">
                    {project.hasImage ? (
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-gray-100 dark:bg-slate-700 shadow-md group-hover:shadow-lg transition-shadow duration-300">
                        <Image
                          src={project.image! || "/placeholder.svg"}
                          alt={`${project.title} logo`}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center shadow-md">
                        <span className="text-2xl">📱</span>
                      </div>
                    )}
                  </div>

                  {/* Project Title and Status */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg md:text-xl font-bold text-black dark:text-white mb-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                      {project.isFYP && (
                        <span className="text-gray-500 dark:text-gray-400 italic text-base ml-2">(FYP)</span>
                      )}
                      {project.subtitle && (
                        <span className="text-gray-600 dark:text-gray-400 text-base ml-2">{project.subtitle}</span>
                      )}
                    </h3>
                    {project.status && (
                      <span className="inline-block bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full italic animate-pulse">
                        {project.status}
                      </span>
                    )}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-4 relative z-10">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tech Stack:</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-slate-700/50 rounded-lg p-2 font-mono group-hover:bg-blue-50 dark:group-hover:bg-slate-600/50 transition-colors duration-300">
                    {project.techStack}
                  </p>
                </div>

                {/* Description */}
                <div className="mb-6 relative z-10">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Description:</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{project.description}</p>
                </div>

                {/* GitHub Link */}
                <div className="flex items-center justify-between relative z-10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-black dark:bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 dark:hover:bg-slate-600 transition-all duration-300 text-sm font-medium hover:scale-105 hover:shadow-lg"
                  >
                    <Github size={16} />
                    <span>View Code</span>
                    <ExternalLink size={14} />
                  </a>
                </div>

                {/* Sparkle effects on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-blue-400 dark:bg-cyan-400 rounded-full animate-sparkle"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                        animationDelay: `${i * 300}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center animate-fade-in">
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
              More projects coming soon! Check out my{" "}
              <a
                href="https://github.com/maheera1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black dark:text-cyan-400 font-semibold hover:underline transition-colors duration-300"
              >
                GitHub
              </a>{" "}
              for the latest updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
