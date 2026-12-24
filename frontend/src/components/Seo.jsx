import { Helmet } from 'react-helmet-async'
import { SITE } from '../data/site'

export default function Seo({
  title,
  description = SITE.description,
  path = '/',
  image = `${SITE.url}/og-image.png`,
  imageAlt = `${SITE.name} — ${SITE.role}`,
  type = 'website',
  keywords = 'Natnael Yazachew, Natanael Yazachew, Full Stack Developer, SaaS Developer, Python, Django, React, Next.js, MySQL, Docker',
  noindex = false,
  jsonLd,
}) {
  const pageTitle = title ? `${title} | ${SITE.name}` : SITE.title
  const url = `${SITE.url}${path}`
  const robots = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content={SITE.name} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={url} />
      <link rel="alternate" type="text/plain" title="LLMs.txt" href={`${SITE.url}/llms.txt`} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={SITE.locale} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {jsonLd ? (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      ) : null}
    </Helmet>
  )
}
