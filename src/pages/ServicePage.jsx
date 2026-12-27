import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, CheckCircle2, Phone, ArrowRight, ChevronDown } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import ServiceImageFrame from '../components/ServiceImageFrame'
import { SERVICES } from '../data/servicesData'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
})

/* ── FAQ Accordion Item ─────────────────────────────────────────── */
function FaqItem({ question, answer, accent }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: 'rgba(255,255,255,0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: open ? `1px solid ${accent}30` : '1px solid rgba(219,171,157,0.30)',
        boxShadow: open ? `0 12px 40px ${accent}10` : '0 4px 16px rgba(113,9,8,0.04)',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
      >
        <span className="font-semibold text-[15px] sm:text-base text-[#1a0a0a] leading-snug">{question}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0"
        >
          <ChevronDown size={18} style={{ color: accent }} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-5 text-[15px] text-[#4a0605]/65 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ServicePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const service = SERVICES[slug]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-5">
          <h1 className="font-display text-3xl font-bold text-[#710908]">Service Not Found</h1>
          <Link to="/" className="btn-primary">Back to Home</Link>
        </div>
        <Footer />
      </div>
    )
  }

  const {
    category,
    badge,
    cardTitle,
    title,
    subtitle,
    intro,
    points,
    accent,
    image,
    alt,
    suggestedFile,
    faqs,
    seoTitle,
    metaDescription,
  } = service

  const backTarget = category === 'specialty' ? '/#specialities' : '/#services'
  const backLabel = category === 'specialty' ? 'All Specialties' : 'All Services'

  return (
    <div className="min-h-screen flex flex-col bg-hero">
      {seoTitle && (
        <SEO
          title={seoTitle}
          description={metaDescription}
          path={`/services/${slug}`}
        />
      )}
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-6 overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-40"
          style={{ background: `radial-gradient(circle, ${accent}18, transparent 70%)`, filter: 'blur(60px)' }}
        />

        <div className="max-w-6xl mx-auto">
          {/* Back */}
          <motion.button
            {...fadeUp(0)}
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#710908]/70 hover:text-[#710908] mb-8 transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} /> Back
          </motion.button>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div>
              <motion.div {...fadeUp(0.05)}>
                <span
                  className="inline-flex px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4"
                  style={{ background: `${accent}14`, color: accent }}
                >
                  {badge}
                </span>
              </motion.div>
              <motion.h1
                {...fadeUp(0.1)}
                className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4 text-[#1a0a0a]"
              >
                {title}
              </motion.h1>
              <motion.p
                {...fadeUp(0.15)}
                className="text-[#4a0605]/65 text-base sm:text-lg leading-relaxed mb-8"
              >
                {subtitle}
              </motion.p>
              <motion.div {...fadeUp(0.2)} className="flex flex-wrap gap-3">
                <Link to="/#contact" className="btn-primary">
                  <Phone size={14} /> Book a Consultation
                </Link>
                <Link to={backTarget} className="btn-ghost">
                  {backLabel}
                </Link>
              </motion.div>
            </div>

            {/* Hero Header Image / Glass Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServiceImageFrame
                src={image}
                alt={alt || title}
                accent={accent}
                placeholderLabel={cardTitle}
                suggestedFile={suggestedFile}
                variant="hero"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="py-16 sm:py-20 px-5 sm:px-6" style={{ background: '#FFFDFB' }}>
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeUp(0)} className="section-label mb-3">Overview</motion.div>
          <motion.div {...fadeUp(0.05)}>
            {intro.split('\n\n').map((para, i) => (
              <p key={i} className="text-[#4a0605]/65 text-base leading-relaxed mb-5 last:mb-0">
                {para}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── What We Cover ── */}
      <section className="py-16 sm:py-20 px-5 sm:px-6 bg-section-alt">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <div className="section-label justify-center mb-3">What We Cover</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1a0a0a]">
              Our Approach to <span className="gradient-text">{cardTitle}</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {points.map(({ title: pt, detail }, i) => (
              <motion.div
                key={pt}
                {...fadeUp((i % 3) * 0.07)}
                className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col gap-3"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `linear-gradient(135deg, ${accent}18, ${accent}28)` }}
                >
                  <CheckCircle2 size={17} style={{ color: accent }} />
                </div>
                <div>
                  <div className="font-semibold text-[#1a0a0a] text-[15px] mb-1">{pt}</div>
                  <div className="text-xs text-[#4a0605]/60 leading-relaxed">{detail}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Common Questions ── */}
      {faqs && faqs.length > 0 && (
        <section className="py-16 sm:py-20 px-5 sm:px-6" style={{ background: '#FFFDFB' }}>
          <div className="max-w-3xl mx-auto">
            <motion.div {...fadeUp(0)} className="text-center mb-12">
              <div className="section-label justify-center mb-3">Common Questions</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1a0a0a]">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
            </motion.div>
            <div className="flex flex-col gap-3">
              {faqs.map(({ question, answer }, i) => (
                <motion.div key={question} {...fadeUp(i * 0.08)}>
                  <FaqItem question={question} answer={answer} accent={accent} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-16 sm:py-20 px-5 sm:px-6 bg-hero">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 {...fadeUp(0)} className="font-display text-3xl sm:text-4xl font-bold text-[#1a0a0a] mb-4">
            Ready to Speak with Dr. Pavan Kumar?
          </motion.h2>
          <motion.p {...fadeUp(0.08)} className="text-[#4a0605]/60 text-base leading-relaxed mb-8">
            Book a consultation and receive a clear, honest assessment of your kidney health — without the wait or the distance.
          </motion.p>
          <motion.div {...fadeUp(0.14)} className="flex flex-wrap gap-3 justify-center">
            <Link to="/#contact" className="btn-primary">
              <Phone size={14} /> Book a Consultation
            </Link>
            <Link to="/" className="btn-ghost">
              Back to Home <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
