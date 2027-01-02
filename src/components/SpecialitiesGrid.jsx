import { motion } from 'framer-motion'
import { Activity, Stethoscope, HeartPulse, ShieldCheck, Eye, Workflow, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SPECIALTY_SERVICES } from '../data/servicesData'

const ICONS = {
  Activity,
  Stethoscope,
  HeartPulse,
  ShieldCheck,
  Eye,
  Workflow,
}

const cardStyle = {
  background: 'rgba(255,255,255,0.45)',
  backdropFilter: 'blur(30px) saturate(180%)',
  WebkitBackdropFilter: 'blur(30px) saturate(180%)',
  border: '1px solid rgba(255,255,255,0.75)',
  borderRadius: 28,
  boxShadow: '0 20px 60px rgba(113,9,8,0.06), 0 4px 16px rgba(113,9,8,0.03)',
  transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s cubic-bezier(0.22,1,0.36,1), border-color 0.4s ease',
}

export default function SpecialitiesGrid() {
  return (
    <section id="specialities" className="relative overflow-hidden py-20 sm:py-28" style={{ background: '#FFF8F4' }}>
      {/* Decorative blob bottom-left */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FB6603 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <div className="section-label justify-center mb-3">Our Core Specialties</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-[#1a0a0a]">
            Our Core <span className="gradient-text">Specialties</span>
          </h2>
          <p className="text-[#4a0605]/55 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed">
            Multidisciplinary medical and surgical departments working together under one roof for complete kidney care.
          </p>
        </motion.div>

        {/* Symmetric 3x2 / 2x3 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTY_SERVICES.map(({ slug, iconKey, cardTitle, cardDesc, accent }, i) => {
            const Icon = ICONS[iconKey] || Activity
            return (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
                className="h-full"
              >
                <Link
                  to={`/services/${slug}`}
                  style={cardStyle}
                  className="h-full p-6 sm:p-7 lg:p-8 flex flex-col justify-between group no-underline"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.borderColor = 'rgba(251,102,3,0.4)'
                    e.currentTarget.style.boxShadow = '0 24px 60px rgba(251,102,3,0.15), 0 8px 24px rgba(113,9,8,0.10)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.75)'
                    e.currentTarget.style.boxShadow = '0 20px 60px rgba(113,9,8,0.06), 0 4px 16px rgba(113,9,8,0.03)'
                  }}
                >
                  <div>
                    {/* Icon container */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 16,
                          background: `linear-gradient(135deg, ${accent}18, rgba(251,102,3,0.12))`,
                          border: `1px solid ${accent}25`,
                        }}
                      >
                        <Icon size={26} style={{ color: accent }} />
                      </div>

                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                        style={{ background: `${accent}14` }}
                      >
                        <ArrowUpRight size={18} style={{ color: accent }} />
                      </div>
                    </div>

                    <h3 className="font-display font-bold mb-2.5 text-xl sm:text-2xl" style={{ color: '#710908' }}>
                      {cardTitle}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-relaxed" style={{ color: '#A35E5D' }}>
                      {cardDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                    style={{ borderTop: '1px solid rgba(113,9,8,0.08)', color: accent }}>
                    Explore {cardTitle} Care
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
