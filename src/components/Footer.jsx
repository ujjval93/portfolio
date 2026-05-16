import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/ujjval93', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/ujjval18', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/ujjvalyadav', label: 'Twitter' },
]

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'contact' },
]

export default function Footer({ scrollToSection }) {
  return (
    <footer className="relative pt-16 pb-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <motion.div whileHover={{ scale: 1.05 }} className="font-['Syne'] font-bold text-2xl cursor-pointer" onClick={() => scrollToSection('home')}>
            <span className="dark:text-white text-gray-900">Ujjval</span>
            <span className="text-purple-500">Yadav</span>
          </motion.div>

          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map(link => (
              <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-sm dark:text-gray-500 text-gray-500 hover:text-purple-500 transition-colors duration-200">
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 glass rounded-xl flex items-center justify-center dark:text-gray-400 text-gray-500 hover:text-purple-500 transition-colors duration-200"
                aria-label={label}
              >
                <Icon size={17} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-sm dark:text-gray-600 text-gray-400">
            © {new Date().getFullYear()} Ujjval Yadav. Crafted with ❤️ using React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}