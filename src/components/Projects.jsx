import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'E-Commerce Frontend',
    description:
      'A responsive e-commerce website UI for browsing products. Implemented product listing and add-to-cart functionality. Designed a modern and user-friendly interface.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/ujjval93/react-product-dashboard',
    live: '#',
    gradient: 'linear-gradient(135deg, #7c3aed22, #a855f722)',
    accent: '#a855f7',
  },
  {
    title: 'Movie Ticket Booking',
    description:
      'A full-stack web application for booking movie tickets online. Features movie listing, seat selection, and ticket booking with a sleek modern UI.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/ujjvalyadav',
    live: '#',
    gradient: 'linear-gradient(135deg, #06b6d422, #3b82f622)',
    accent: '#06b6d4',
  },
  {
    title: 'Portfolio Website',
    description:
      'This very portfolio — a highly animated, premium developer portfolio with glassmorphism design, dark/light mode, Framer Motion animations, and smooth scroll.',
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/ujjvalyadav',
    live: '#',
    gradient: 'linear-gradient(135deg, #f59e0b22, #ef444422)',
    accent: '#f59e0b',
  },
  {
    title: 'Weather Dashboard',
    description:
      'A real-time weather dashboard fetching live data from OpenWeatherMap API. Features city search, 5-day forecast, and beautiful animated weather icons.',
    tech: ['React', 'REST API', 'CSS3', 'JavaScript'],
    github: 'https://github.com/ujjvalyadav',
    live: '#',
    gradient: 'linear-gradient(135deg, #10b98122, #06b6d422)',
    accent: '#10b981',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] },
  },
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      {/* Subtle divider line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(168,85,247,0.3), transparent)' }}
      />

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{
              background: 'rgba(6, 182, 212, 0.1)',
              border: '1px solid rgba(6, 182, 212, 0.25)',
              color: '#06b6d4',
            }}
          >
            Work
          </span>
          <h2
            className="font-['Syne'] font-extrabold dark:text-white text-gray-900"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Featured{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Projects
            </span>
          </h2>
          <p className="dark:text-gray-500 text-gray-500 mt-4 max-w-lg mx-auto text-[15px]">
            A curated selection of real-world projects built with modern web technologies.
          </p>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-2 gap-6"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group relative rounded-3xl overflow-hidden cursor-default transition-all duration-500"
              style={{
                background: project.gradient,
                border: `1px solid ${project.accent}33`,
                boxShadow: `0 8px 40px rgba(0,0,0,0.2)`,
              }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{
                  boxShadow: `inset 0 0 60px ${project.accent}20`,
                }}
              />

              {/* Card number */}
              <div
                className="absolute top-5 right-5 font-['Syne'] font-bold text-5xl opacity-5 select-none"
                style={{ color: project.accent }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>

              <div className="p-8">
                {/* Title */}
                <h3
                  className="font-['Syne'] font-bold text-xl dark:text-white text-gray-900 mb-3 flex items-center gap-2"
                >
                  {project.title}
                  <ArrowUpRight
                    size={18}
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: project.accent }}
                  />
                </h3>

                {/* Description */}
                <p className="dark:text-gray-400 text-gray-600 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{
                        background: `${project.accent}15`,
                        border: `1px solid ${project.accent}30`,
                        color: project.accent,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold dark:text-white text-gray-900 transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={15} />
                    GitHub
                  </motion.a>

                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${project.accent}, ${project.accent}cc)`,
                      boxShadow: `0 4px 16px ${project.accent}40`,
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/ujjvalyadav"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm dark:text-gray-400 text-gray-600 hover:text-purple-500 transition-colors duration-200"
          >
            <Github size={16} />
            See all projects on GitHub
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}