import { useState } from 'react'
import { ImagePlus } from 'lucide-react'

/**
 * Reusable glassmorphism image container for both service cards and dedicated
 * service hero sections. Renders the real image when available, or a clean
 * branded glass placeholder slot ready for future image uploads.
 */
export default function ServiceImageFrame({
  src,
  alt,
  accent = '#710908',
  placeholderLabel = 'Clinical Visual',
  suggestedFile,
  variant = 'card',
}) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  if (variant === 'hero') {
    return (
      <div className="relative">
        <div
          className="absolute -inset-4 rounded-[32px] pointer-events-none"
          style={{ background: `radial-gradient(circle, ${accent}20 0%, transparent 72%)`, filter: 'blur(20px)' }}
        />
        <div
          className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl"
          style={{
            background: 'rgba(255,255,255,0.55)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(255,255,255,0.85)',
            padding: 12,
          }}
        >
          {showImage ? (
            <img
              src={src}
              alt={alt}
              decoding="async"
              onError={() => setFailed(true)}
              className="w-full h-full object-contain rounded-2xl bg-white/85 p-2"
            />
          ) : (
            <PlaceholderSurface
              accent={accent}
              label={placeholderLabel}
              suggestedFile={suggestedFile}
              large
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full sm:w-[210px] md:w-[240px] lg:w-[270px] h-[180px] sm:h-[150px] shrink-0">
      <div
        className="absolute -inset-1.5 rounded-[22px] pointer-events-none opacity-60"
        style={{ background: `radial-gradient(circle, ${accent}25 0%, transparent 72%)`, filter: 'blur(12px)' }}
      />
      <div
        className="relative w-full h-full rounded-2xl p-2 flex items-center justify-center overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1.5px solid rgba(255, 255, 255, 0.95)',
          boxShadow: `0 12px 30px rgba(113,9,8,0.08), 0 1px 0 rgba(255,255,255,0.95) inset, 0 0 0 1px ${accent}14`,
        }}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <PlaceholderSurface
            accent={accent}
            label={placeholderLabel}
            suggestedFile={suggestedFile}
          />
        )}
      </div>
    </div>
  )
}

function PlaceholderSurface({ accent, label, suggestedFile, large = false }) {
  return (
    <div
      className="w-full h-full rounded-xl flex flex-col items-center justify-center text-center px-3 select-none transition-transform duration-500 group-hover:scale-[1.02]"
      style={{
        background: `linear-gradient(135deg, rgba(255,248,244,0.95) 0%, ${accent}10 100%)`,
        border: `1.5px dashed ${accent}38`,
      }}
    >
      <div
        className={`${large ? 'w-14 h-14 rounded-2xl mb-3' : 'w-10 h-10 rounded-xl mb-2'} flex items-center justify-center`}
        style={{
          background: `${accent}14`,
          border: `1px solid ${accent}24`,
        }}
      >
        <ImagePlus size={large ? 26 : 18} style={{ color: accent }} />
      </div>
      <span
        className={`font-display font-bold leading-tight ${large ? 'text-base sm:text-lg mb-1' : 'text-xs mb-0.5'}`}
        style={{ color: '#710908' }}
      >
        {label}
      </span>
      <span
        className={`${large ? 'text-xs' : 'text-[10px]'} font-medium`}
        style={{ color: '#A35E5D' }}
      >
        Image Space Reserved
      </span>
      {large && suggestedFile && (
        <span
          className="mt-2 px-2.5 py-1 rounded-full text-[11px] font-medium"
          style={{ background: 'rgba(255,255,255,0.75)', color: '#710908', border: `1px solid ${accent}22` }}
        >
          public{suggestedFile}
        </span>
      )}
    </div>
  )
}
