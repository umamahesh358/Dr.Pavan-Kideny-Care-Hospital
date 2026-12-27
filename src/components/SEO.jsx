import { Helmet } from 'react-helmet-async'

const SITE_NAME = "Dr. Pavan Kidney Care"
const DEFAULT_IMAGE = '/images/heroImg.png'

/**
 * Per-route SEO: title/description/canonical/OG/Twitter + JSON-LD.
 * Canonical & OG URLs are derived from window.location so the same build
 * works correctly on any domain (localhost, staging, or production).
 */
export default function SEO({ title, description, path = '/', image = DEFAULT_IMAGE, jsonLd }) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const url = `${origin}${path}`
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Best Nephrologist & Kidney Specialist in Vijayawada`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${origin}${image}`} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${origin}${image}`} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  )
}
