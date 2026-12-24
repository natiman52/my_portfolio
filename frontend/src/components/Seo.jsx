import { Helmet } from 'react-helmet-async'
import { SITE } from '../data/site'

export default function Seo({
  title,
  description = SITE.description,
  path = '/',
  image = `${SITE.url}/favicon.svg`,
  type = 'website',
  jsonLd,
}) {
  const pageTitle = title ? `${title} | ${SITE.name}` : SITE.title
  const url = `${SITE.url}${path}`

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={SITE.locale} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {jsonLd ? (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      ) : null}
    </Helmet>
  )
}
