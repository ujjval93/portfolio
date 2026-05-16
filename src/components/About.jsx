import { motion } from 'framer-motion'
import { Code2, Palette, Zap, Globe } from 'lucide-react'

const skills = [
  { category: 'Frontend', items: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'], color: '#a855f7' },
  { category: 'Styling', items: ['Tailwind CSS', 'Framer Motion', 'SCSS', 'Styled Components'], color: '#06b6d4' },
  { category: 'Tools', items: ['Git', 'Vite', 'VS Code', 'Figma', 'npm'], color: '#f59e0b' },
  { category: 'Learning', items: ['Node.js', 'MongoDB', 'Express.js', 'Next.js'], color: '#10b981' },
]

const traits = [
  { icon: Code2, label: 'Clean Code', desc: 'Writing maintainable, scalable code.' },
  { icon: Palette, label: 'UI Design', desc: 'Eye for detail and aesthetics.' },
  { icon: Zap, label: 'Performance', desc: 'Fast, optimized web experiences.' },
  { icon: Globe, label: 'Responsive', desc: 'Works flawlessly on all devices.' },
]

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24" style={{ background: 'linear-gradient(to bottom, transparent, rgba(168,85,247,0.3), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full" style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', color: '#a855f7' }}>
            About
          </span>
          <h2 className="font-['Syne'] font-extrabold dark:text-white text-gray-900" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            About{' '}
            <span style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Me
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg dark:text-gray-400 text-gray-600 leading-relaxed mb-6">
              I'm <span className="dark:text-white text-gray-900 font-semibold">Ujjval Yadav</span>, a passionate frontend developer with 2+ years of hands-on experience building modern web applications. I love turning ideas into elegant, performant interfaces.
            </p>
            <p className="text-base dark:text-gray-500 text-gray-500 leading-relaxed mb-8">
              My journey started with curiosity about how websites work, and evolved into a deep passion for crafting exceptional user experiences. I specialize in React ecosystem and modern CSS techniques.
            </p>

            {/* Traits grid */}
            <div className="grid grid-cols-2 gap-4">
              {traits.map(({ icon: Icon, label, desc }) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-4"
                >
                  <Icon size={20} className="mb-2" style={{ color: '#a855f7' }} />
                  <div className="text-sm font-semibold dark:text-white text-gray-900 mb-0.5">{label}</div>
                  <div className="text-xs dark:text-gray-500 text-gray-500">{desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {skills.map(({ category, items, color }, i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-5"
              >
                <h4 className="font-['Syne'] font-semibold text-sm mb-3" style={{ color }}>{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {items.map(item => (
                    <span key={item} className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: `${color}15`, border: `1px solid ${color}30`, color }}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}