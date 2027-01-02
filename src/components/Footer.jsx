import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ArrowUp, Activity } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const quickLinks = [
  { label: 'Home',         hash: '#home' },
  { label: 'Services',     hash: '#services' },
  { label: 'About',        hash: '#about' },
  { label: 'Specialities', hash: '#specialities' },
  { label: 'Team',         hash: '#doctor', page: '/team' },
  { label: 'Doctor',       hash: '#doctor' },
  { label: 'Contact',      hash: '#contact' },
]

const services = [
  { label: 'CKD Care',                 link: '/services/ckd' },
  { label: 'AKI Treatment',            link: '/services/aki' },
  { label: 'Nephrotic Syndrome',       link: '/services/nephrotic-syndrome' },
  { label: 'Diabetic Kidney Disease',  link: '/services/diabetic-kidney-disease' },
  { label: 'Hypertension Care',        link: '/services/hypertension' },
  { label: 'Kidney Infections',        link: '/services/kidney-infections' },
  { label: 'Kidney Stones',            link: '/services/kidney-stones' },
  { label: 'Pediatric Kidney Care',    link: '/services/pediatric-kidney-diseases' },
  { label: 'Dialysis Care',             link: '/services/dialysis' },
  { label: 'Kidney Transplantation',    link: '/services/transplant' },
  { label: 'Interventional Nephrology', link: '/services/interventional-nephrology' },
]

const linkHoverStyle = { color: '#FB6603' }
const linkBaseStyle = { color: 'rgba(255, 248, 244, 0.94)', fontSize: 15, textDecoration: 'none', transition: 'color 0.2s' }

function FooterLink({ href, children }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      style={{ ...linkBaseStyle, ...(hovered ? linkHoverStyle : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </a>
  )
}

export default function Footer() {
  const [showTop, setShowTop] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'
  // On Home, hash links scroll in-page; on other routes, route back to Home + hash.
  const sectionHref = (hash) => (onHome ? hash : `/${hash}`)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <footer
        id="contact-footer"
        style={{
          background: 'linear-gradient(135deg, #710908 0%, #4a0605 55%, #250302 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient atmospheric glows */}
        <div
          style={{
            position: 'absolute',
            top: '-80px',
            left: '-80px',
            width: '460px',
            height: '460px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(251,102,3,0.12) 0%, transparent 70%)',
            filter: 'blur(50px)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '0',
            right: '-60px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(163,94,93,0.14) 0%, transparent 70%)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 pt-16 sm:pt-20 pb-20 sm:pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">

            {/* Col 1 — Brand & Care Mission */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                {/* Seamlessly blended brand logo — zero harsh white sticker box */}
                <div className="mb-5 relative inline-block group">
                  <div
                    className="absolute -inset-2 rounded-2xl pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity"
                    style={{
                      background: 'radial-gradient(circle, rgba(251,102,3,0.20) 0%, transparent 72%)',
                      filter: 'blur(12px)',
                    }}
                  />
                  <img
                    src="/images/dr_pavan_logo_dark_footer.png"
                    alt="Dr. PAVAN KIDNEY CARE"
                    loading="lazy"
                    className="h-16 sm:h-20 w-auto object-contain relative z-10 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <p style={{ fontSize: 15, color: 'rgba(255, 248, 244, 0.92)', lineHeight: 1.75, maxWidth: 360 }}>
                  Specialised nephrology and kidney care delivered with clinical precision, advanced technology, and compassionate listening for patients across Andhra Pradesh.
                </p>

                {/* Sub-badge: Diagnostics Partner */}
                <div
                  className="mt-6 p-3.5 rounded-xl flex items-center gap-3"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(251,102,3,0.18)', color: '#FB6603' }}
                  >
                    <Activity size={16} />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">Comprehensive Diagnostic Wing</p>
                    <p style={{ fontSize: 11.5, color: 'rgba(255, 248, 244, 0.84)' }}>
                      In-house CT, Ultrasound, Digital X-ray &amp; Hormone Labs
                    </p>
                  </div>
                </div>
              </div>

              {/* General timings and email */}
              <div className="mt-6 pt-5 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-2.5">
                  <Mail size={13} style={{ color: '#FB6603' }} className="shrink-0" />
                  <FooterLink href="mailto:customercare@drpavankidneycare.in">customercare@drpavankidneycare.in</FooterLink>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={13} style={{ color: '#FB6603' }} className="shrink-0" />
                  <span style={{ fontSize: 13.5, color: 'rgba(255, 248, 244, 0.92)' }}>Mon–Sun : 24/7</span>
                </div>
              </div>
            </div>

            {/* Col 2 — Quick Links */}
            <div className="lg:col-span-2">
              <p className="font-bold text-white mb-5 tracking-wide" style={{ fontSize: 15 }}>
                Quick Links
              </p>
              <ul className="space-y-3">
                {quickLinks.map(({ label, hash, page }) => (
                  <li key={label}>
                    <FooterLink href={page || sectionHref(hash)}>{label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Clinical & Diagnostic Services */}
            <div className="lg:col-span-2">
              <p className="font-bold text-white mb-5 tracking-wide" style={{ fontSize: 15 }}>
                Our Services
              </p>
              <ul className="space-y-2.5">
                {services.map(({ label, link }) => (
                  <li key={label}>
                    <FooterLink href={link}>{label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 — Our Centres & Diagnostics */}
            <div className="lg:col-span-4">
              <p className="font-bold text-white mb-5 tracking-wide" style={{ fontSize: 15 }}>
                Our Centres &amp; Diagnostics
              </p>

              <div className="space-y-3.5">
                {/* 1. Poranki Kidney Care Centre */}
                <div
                  className="p-3.5 rounded-xl transition-all duration-300 hover:border-orange-500/40"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <p className="font-semibold text-xs tracking-wider uppercase flex items-center gap-1.5 mb-1.5" style={{ color: '#FB6603' }}>
                    <MapPin size={13} className="shrink-0" /> Poranki Centre (Vijayawada)
                  </p>
                  <p style={{ fontSize: 13, color: 'rgba(255, 248, 244, 0.92)', lineHeight: 1.55 }}>
                    Door no: 13-204, Beside Sono Vision, Poranki, Krishna District, Andhra Pradesh 521137
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Phone size={12} style={{ color: '#FB6603' }} className="shrink-0" />
                    <FooterLink href="tel:+917842907155">+91 7842 907 155</FooterLink>
                  </div>
                </div>

                {/* 2. Machilipatnam Kidney Care Centre */}
                <div
                  className="p-3.5 rounded-xl transition-all duration-300 hover:border-orange-500/40"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <p className="font-semibold text-xs tracking-wider uppercase flex items-center gap-1.5 mb-1.5" style={{ color: '#FB6603' }}>
                    <MapPin size={13} className="shrink-0" /> Machilipatnam
                  </p>
                  <p style={{ fontSize: 13, color: 'rgba(255, 248, 244, 0.92)', lineHeight: 1.55 }}>
                    Beside Anjaneya Swamy Temple, Police Quarters, Machilipatnam, Andhra Pradesh 521001
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} style={{ color: '#FB6603' }} className="shrink-0" />
                      <FooterLink href="tel:+917207099144">+91 72070 99144</FooterLink>
                    </div>
                    <span style={{ color: 'rgba(255, 248, 244, 0.55)' }}>·</span>
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} style={{ color: '#FB6603' }} className="shrink-0" />
                      <FooterLink href="tel:+917207099166">+91 72070 99166</FooterLink>
                    </div>
                  </div>
                </div>

                {/* 3. iRIS Imaging & Diagnostics Facility */}
                <div
                  className="p-3.5 sm:p-4 rounded-xl transition-all duration-300 hover:border-orange-500/40"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {/* Crisp white badge behind iRIS Logo so name & tagline stand out cleanly */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="bg-white rounded-xl px-3 py-1.5 shadow-sm inline-flex items-center">
                      <img
                        src="/images/iris_diagnostics_transparent.png"
                        alt="iRIS IMAGING & DIAGNOSTICS — Compassion · Innovation · Trust"
                        loading="lazy"
                        className="h-9 sm:h-10 w-auto object-contain"
                      />
                    </div>
                    <span
                      className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shrink-0"
                      style={{ background: 'rgba(251,102,3,0.18)', color: '#FC9F5E' }}
                    >
                      Diagnostics
                    </span>
                  </div>

                  <p style={{ fontSize: 13, color: 'rgba(255, 248, 244, 0.92)', lineHeight: 1.55 }}>
                    Door no: 13-204, Beside Sono Vision, Poranki, Krishna District, Andhra Pradesh 521137
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} style={{ color: '#FB6603' }} className="shrink-0" />
                      <FooterLink href="tel:08662585888">0866 258 5888</FooterLink>
                    </div>
                    <span style={{ color: 'rgba(255, 248, 244, 0.55)' }}>·</span>
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} style={{ color: '#FB6603' }} className="shrink-0" />
                      <FooterLink href="tel:+919675219999">+91 967 521 9999</FooterLink>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Bottom copyright bar */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 24 }}
          >
            <p style={{ fontSize: 13, color: 'rgba(255, 248, 244, 0.78)' }}>
              © {new Date().getFullYear()} Dr. PAVAN KIDNEY CARE all rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms of Service</FooterLink>
            </div>
          </div>
        </div>

        {/* ECG gradient bar */}
        <div style={{ height: 4, background: 'linear-gradient(90deg, #710908, #FB6603, #FC9F5E, #FB6603, #710908)' }} />
      </footer>

      {/* Floating CTA — Facebook, YouTube, Instagram, WhatsApp & Call */}
      <div className="fixed bottom-4 right-3 sm:bottom-8 sm:right-6 z-40 flex flex-col gap-2">
        {/* TODO: Replace with official Facebook page URL */}
        <motion.a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow us on Facebook"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl"
          style={{ background: '#1877F2', boxShadow: '0 6px 20px rgba(24,119,242,0.40)' }}
        >
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 sm:w-[22px] sm:h-[22px]">
            <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
          </svg>
        </motion.a>

        <motion.a
          href="https://youtube.com/@dr.pavankidneycare?si=nK9w4EJmwkobcG8d"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Subscribe on YouTube"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl"
          style={{ background: '#FF0000', boxShadow: '0 6px 20px rgba(255,0,0,0.40)' }}
        >
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 sm:w-[22px] sm:h-[22px]">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </motion.a>

        <motion.a
          href="https://www.instagram.com/dr.pavankidney/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow us on Instagram"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl"
          style={{
            background: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
            boxShadow: '0 6px 20px rgba(221,42,123,0.40)',
          }}
        >
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 sm:w-[22px] sm:h-[22px]">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </motion.a>

        <motion.a
          href="https://wa.me/917842907155"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl"
          style={{ background: '#25D366', boxShadow: '0 6px 20px rgba(37,211,102,0.40)' }}
        >
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 sm:w-[22px] sm:h-[22px]">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L.057 23.428a.75.75 0 00.916.916l5.573-1.471A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.725 9.725 0 01-4.964-1.362l-.355-.212-3.683.972.986-3.595-.232-.371A9.722 9.722 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
          </svg>
        </motion.a>

        <motion.a
          href="tel:+917842907155"
          aria-label="Call us"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.4, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl"
          style={{ background: 'linear-gradient(135deg, #710908, #FB6603)', boxShadow: '0 6px 20px rgba(113,9,8,0.45)' }}
        >
          <Phone className="w-5 h-5 sm:w-[22px] sm:h-[22px]" color="white" />
        </motion.a>
      </div>

      {/* Scroll-to-top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.25 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="hidden sm:flex fixed bottom-8 left-6 z-40 w-12 h-12 rounded-full items-center justify-center text-white"
            style={{
              background: 'linear-gradient(135deg, #FB6603, #FC9F5E)',
              boxShadow: '0 6px 24px rgba(251,102,3,0.45)',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
