import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">AI &amp; Machine Learning · Tirupur</p>
          <h1>Hi, I'm Madhumidhan.L</h1>
          <p className="subtitle">Aspiring AI Engineer.</p>
          <p className="intro">
            I’m pursuing a B.E. in Artificial Intelligence and Machine Learning at Sree Sakthi Technical Campus.
            I’m curious about AI and machine learning and focused on developing a thoughtful, practical foundation
            for my engineering career.
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#projects">
              View projects
              <ArrowDownRight size={18} strokeWidth={1.8} />
            </a>
            <a className="text-action" href="#contact">Get in touch</a>
          </div>
        </motion.div>

        <motion.div
          className="portrait-column"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-frame">
            <img
              className="portrait-image"
              src="/images/profile.jpeg"
              alt="Madhumidhan"
              width="800"
              height="1000"
              fetchPriority="high"
            />
          </div>
          <div className="portrait-caption">
            <span>Tirupur, Tamil Nadu</span>
            <span>B.E. AI &amp; ML</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
