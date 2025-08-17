"use client"

export default function ExperiencePage() {
  const experiences = [
    {
      title: "Business Development Manager Intern",
      company: "Inventiosoft",
      period: "June 2024 - August 2024",
      type: "Internship",
      responsibilities: [
        "Sourced potential projects on Upwork and submitted tailored proposals to meet client needs",
        "Secured a $100K project through effective bidding and client communication",
        "Gained hands-on experience in proposal writing, lead generation, and basic project scoping",
      ],
    },
  ]

  const volunteering = [
    {
      title: "Board Member & Graphic Designer",
      organization: "Share and Care Foundation",
      period: "July 2024 - Present",
      description:
        "Contribute to strategic decision-making, fundraising, and advocacy while designing impactful digital and print materials to promote campaigns and events.",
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
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-2 animate-fade-in">
              experience.
            </h1>
            <p className="text-gray-500 dark:text-gray-300 text-lg md:text-xl font-light animate-slide-up">
              Professional journey and contributions
            </p>
          </div>

          {/* Professional Experience */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-8 animate-slide-right">
              Professional Experience
            </h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm rounded-lg p-6 md:p-8 shadow-sm border border-gray-200/50 dark:border-slate-600/50 animate-slide-up hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-purple-400/5 to-pink-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>

                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 relative z-10">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl md:text-2xl font-semibold text-black dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
                        {exp.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg mb-2">{exp.company}</p>
                      <span className="inline-block bg-gray-100 dark:bg-slate-700/50 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm font-medium group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors duration-300">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 italic text-sm md:text-base">{exp.period}</p>
                  </div>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300 relative z-10">
                    {exp.responsibilities.map((responsibility, idx) => (
                      <li
                        key={idx}
                        className="flex items-start group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300"
                      >
                        <span className="text-black dark:text-cyan-400 mr-3 mt-1 group-hover:scale-125 transition-transform duration-300">
                          •
                        </span>
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Sparkle effects on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400 dark:bg-cyan-400 rounded-full animate-sparkle"
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                          animationDelay: `${i * 400}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-8 animate-slide-left">
              Volunteering & Leadership
            </h2>
            <div className="space-y-6">
              {volunteering.map((vol, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm rounded-lg p-6 md:p-8 shadow-sm border border-gray-200/50 dark:border-slate-600/50 animate-slide-up hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-blue-400/5 to-purple-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>

                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 relative z-10">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl md:text-2xl font-semibold text-black dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">
                        {vol.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg">{vol.organization}</p>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 italic text-sm md:text-base">{vol.period}</p>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed relative z-10 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {vol.description}
                  </p>

                  {/* Light rays on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute bg-green-400/20 dark:bg-green-400/30 animate-light-ray"
                        style={{
                          width: "2px",
                          height: "100%",
                          left: `${25 + i * 25}%`,
                          transformOrigin: "center",
                          animationDelay: `${i * 200}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Achievements */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-8 animate-slide-left">
              Academic Achievements
            </h2>
            <div className="space-y-6">
              {[
                {
                  title: "Scholarship Recipient",
                  period: "2019 - 2021",
                  description: "Awarded a scholarship during A Levels for academic excellence.",
                },
                {
                  title: "Deputy President - Math Society",
                  period: "2020 - 2021",
                  description:
                    "Served as Deputy President for Math Society, leading mathematical initiatives and events.",
                },
                {
                  title: "ISMO Math Competition",
                  period: "2013",
                  description:
                    "Achieved 51st position nationwide and 32nd in city in ISMO (International School Mathematics Olympiad).",
                },
              ].map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-800/50 dark:backdrop-blur-sm rounded-lg p-6 md:p-8 shadow-sm border border-gray-200/50 dark:border-slate-600/50 animate-slide-up hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-orange-400/5 to-red-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>

                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 relative z-10">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl md:text-2xl font-semibold text-black dark:text-white mb-2 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors duration-300">
                        {achievement.title}
                      </h3>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 italic text-sm md:text-base">{achievement.period}</p>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed relative z-10 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {achievement.description}
                  </p>

                  {/* Trophy sparkles on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-400 dark:bg-yellow-300 rounded-full animate-sparkle"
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
          </div>
        </div>
      </div>
    </div>
  )
}
