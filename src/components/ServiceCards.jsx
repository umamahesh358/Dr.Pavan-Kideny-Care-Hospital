import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ServiceImageFrame from './ServiceImageFrame'
import { HOME_HIGHLIGHT_SERVICES } from '../data/servicesData'

const cardStyle = {
  background: 'rgba(255, 255, 255, 0.6)',
  backdropFilter: 'blur(30px) saturate(180%)',
  WebkitBackdropFilter: 'blur(30px) saturate(180%)',
  border: '1px solid rgba(255,255,255,0.75)',
  borderRadius: 28,
  boxShadow: '0 20px 60px rgba(113,9,8,0.08), 0 4px 16px rgba(113,9,8,0.04)',
  transition: 'box-shadow 0.4s cubic-bezier(0.22,1,0.36,1), border-color 0.4s ease',
}

export default function ServiceCards() {
  return (
    <section id="services" className="py-20 sm:py-28 px-5 sm:px-6 bg-section-alt relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(251,102,3,0.06), transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-16"
        >
          <div className="section-label justify-center mb-3">Our Core Services</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a0a0a]">
            Our Core <span className="gradient-text">Services</span>
          </h2>
          <p className="text-[#4a0605]/55 mt-4 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed">
            Focused, evidence-based kidney care — from early chronic and acute kidney management to stone prevention.
          </p>
        </motion.div>

        <div className="flex flex-col gap-5 sm:gap-6 relative z-10">
          {HOME_HIGHLIGHT_SERVICES.map(({ slug, badge, cardTitle, cardDesc, image, alt, accent, suggestedFile }, i) => (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/services/${slug}`}
                style={cardStyle}
                className="p-4 sm:p-5 lg:p-6 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 lg:gap-8 group sm:min-h-[190px] block transition-all duration-400 no-underline"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(251,102,3,0.45)'
                  e.currentTarget.style.boxShadow = '0 28px 80px rgba(251,102,3,0.22), 0 8px 28px rgba(251,102,3,0.12)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.75)'
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(113,9,8,0.08), 0 4px 16px rgba(113,9,8,0.04)'
                }}
              >
                <ServiceImageFrame
                  src={image}
                  alt={alt}
                  accent={accent}
                  placeholderLabel={cardTitle}
                  suggestedFile={suggestedFile}
                  variant="card"
                />

                <div className="flex-1 flex flex-col justify-center min-w-0">
                  <span
                    className="inline-flex self-start px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-2"
                    style={{ background: `${accent}14`, color: accent }}
                  >
                    {badge}
                  </span>
                  <h3
                    className="font-display font-bold mb-1.5 text-xl sm:text-2xl lg:text-[26px] leading-tight"
                    style={{ color: '#710908' }}
                  >
                    {cardTitle}
                  </h3>
                  <p className="text-[15px] sm:text-base leading-relaxed sm:line-clamp-3 lg:line-clamp-2" style={{ color: '#A35E5D' }}>
                    {cardDesc}
                  </p>
                </div>

                <div className="flex sm:items-center justify-end sm:justify-center shrink-0">
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                    style={{ background: `${accent}14` }}
                  >
                    <ArrowUpRight size={22} style={{ color: accent }} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
