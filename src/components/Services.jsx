import { motion } from 'framer-motion'
import { Monitor, Smartphone, Palette, Zap, Code, RefreshCw } from 'lucide-react'

const services = [
  {
    icon: Monitor,
    title: 'Web Development',
    description: 'Building responsive, performant web apps with React and modern tooling.',
    color: '#a855f7',
    gradient: 'linear-gradient(135deg, #7c3aed22, #a855f722)',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Pixel-perfect interfaces that look great on any screen size.',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d422, #3b82f622)',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Crafting intuitive, beautiful designs using Figma and modern design systems.',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b22, #ef444422)',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimizing load times, rendering, and overall web performance.',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b98122, #06b6d422)',
  },
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Writing maintainable, well-documented, scalable codebases.',
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, #ec489922, #a855f722)',
  },
  {
    icon: RefreshCw,
    title: 'Maintenance',
    description: 'Ongoing support, updates, and improvements for your projects.',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf622, #06b6d422)',
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const card = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
}

export default function Services() {
  return (
    <section id="services" className="py-28 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24" style={{ background: 'linear-gradient(to bottom, transparent, rgba(6,182,212,0.3), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full" style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.25)', color: '#06b6d4' }}>
            Services
          </span>
          <h2 className="font-['Syne'] font-extrabold dark:text-white text-gray-900" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            What I{' '}
            <span style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Offer
            </span>
          </h2>
          <p className="dark:text-gray-500 text-gray-500 mt-4 max-w-lg mx-auto text-[15px]">
            End-to-end frontend solutions tailored to your needs.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map(({ icon: Icon, title, description, color, gradient }) => (
            <motion.div
              key={title}
              variants={card}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative rounded-3xl p-7 cursor-default transition-all duration-500"
              style={{ background: gradient, border: `1px solid ${color}33` }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: `${color}20`, border: `1px solid ${color}40` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <h3 className="font-['Syne'] font-bold text-lg dark:text-white text-gray-900 mb-3">{title}</h3>
              <p className="text-sm dark:text-gray-400 text-gray-600 leading-relaxed">{description}</p>

              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{ boxShadow: `inset 0 0 60px ${color}15` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}