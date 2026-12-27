import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const qualifications = ['MBBS', 'MD – General Medicine', 'DM – Nephrology']

const badges = [
  { label: 'MBBS',           angle: -30 },
  { label: 'MD',             angle: 90  },
  { label: 'DM Nephrology',  angle: 210 },
]

function badgePosition(angleDeg, radius = 44) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    left: `calc(50% + ${Math.cos(rad) * radius}% - 48px)`,
    top:  `calc(50% + ${Math.sin(rad) * radius}% - 18px)`,
  }
}

export default function DoctorSection() {
  return (
    <section id="doctor" className="relative overflow-hidden py-20 sm:py-28" style={{ background: '#FFFDFB' }}>

      {/* Decorative blob top-left */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.08, 0.14, 0.08] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FB6603 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">

          {/* Left — Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center w-full max-w-[340px] sm:max-w-[380px] mx-auto min-h-[290px] sm:min-h-[360px] lg:min-h-[380px]"
          >
            {/* Radial glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(251,102,3,0.12) 0%, transparent 70%)' }} />
            </div>

            {/* Portrait frame */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2"
              style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '2px solid rgba(255,255,255,0.30)',
                boxShadow: '0 32px 80px rgba(113,9,8,0.18), 0 8px 24px rgba(251,102,3,0.10)',
              }}>
              <div className="w-full h-full rounded-full overflow-hidden bg-white/40">
                <img
                  src="/images/dr_pavan_kumar_portrait.jpeg"
                  alt="Dr. Pavan Kumar — Consultant Nephrologist & Kidney Specialist"
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_12%]"
                />
              </div>
            </div>

            {/* Floating badges */}
            {badges.map(({ label, angle }) => (
              <motion.div
                key={label}
                animate={{ y: [-10, 0, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: angle / 360 }}
                className="absolute flex items-center justify-center px-3.5 sm:px-4.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-[#710908] whitespace-nowrap rounded-full"
                style={{
                  ...badgePosition(angle),
                  background: 'rgba(255,255,255,0.60)',
                  backdropFilter: 'blur(40px)',
                  WebkitBackdropFilter: 'blur(40px)',
                  border: '1px solid rgba(255,255,255,0.65)',
                  boxShadow: '0 8px 24px rgba(113,9,8,0.12)',
                }}
              >
                {label}
              </motion.div>
            ))}
          </motion.div>

          {/* Right — Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-3 font-bold" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FB6603' }}>
              Meet Your Doctor
            </p>
            <h2 className="font-display font-bold leading-tight mb-2 text-3xl sm:text-4xl lg:text-5xl text-[#710908]">
              Dr. Pavan Kumar
            </h2>
            <p className="mb-1 font-semibold text-base sm:text-lg text-[#FB6603]">
              MBBS, MD (General Medicine), DM (Nephrology)
            </p>

            <p className="mb-5 font-semibold text-base sm:text-lg text-[#FB6603]">
              Consultant Nephrologist &amp; Kidney Transplant Physician
            </p>
            <p className="mb-4 leading-relaxed text-[15px] sm:text-base lg:text-lg text-[#A35E5D]">
              With 11 years of dedicated practice in nephrology, Dr. Pavan Kumar has developed a clear and methodical approach to kidney care. His clinical work spans the full spectrum of renal conditions — from early chronic kidney disease to dialysis and post-transplant follow-up.
            </p>
            <p className="mb-8 sm:mb-10 leading-relaxed text-[15px] sm:text-base lg:text-lg text-[#A35E5D]">
              Patients often remark on two qualities: the clarity with which he explains complex medical information, and the unhurried attention he gives during consultations. He believes that informed patients make better decisions, and that good medicine begins with listening. Having served patients from both urban and peripheral regions of Andhra Pradesh, Dr. Pavan remains committed to making specialised nephrology accessible beyond major metropolitan centres.
            </p>

            {/* Qualification pills */}
            <div className="flex flex-wrap gap-3">
              {qualifications.map((q) => (
                <div key={q}
                  style={{
                    background: 'rgba(255,255,255,0.60)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(113,9,8,0.12)',
                    borderRadius: 60,
                    padding: '10px 20px',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#710908',
                  }}>
                  {q}
                </div>
              ))}
            </div>

            <Link to="/team" className="btn-primary inline-flex mt-10">
              Know More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
