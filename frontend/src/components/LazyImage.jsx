import { useState } from 'react'
import { mediaUrl } from '../services/api'

export default function LazyImage({
  src,
  alt,
  className = '',
  eager = false,
  sizes,
  width,
  height,
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const resolved = mediaUrl(src)

  if (!resolved || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#E6E0F0] text-xs tracking-[0.2em] text-[#330072] ${className}`}
        role="img"
        aria-label={alt}
      >
        {alt}
      </div>
    )
  }

  return (
    <img
      src={resolved}
      alt={alt}
      sizes={sizes}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'low'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
