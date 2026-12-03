import { useEffect, useMemo, useState } from 'react'

/**
 * Renders an image from a list of candidate sources and falls back to the last
 * one (the placeholder) whenever a file is missing. This lets the site pick up
 * a photo that has simply been dropped into /public without any code changes.
 *
 * The placeholder is shown immediately, then swapped for the first candidate
 * that actually loads — so visitors never see a broken-image icon.
 */
export function SmartImage({ sources, alt, className = '', ...imgProps }) {
  const sourceKey = sources.join('|')
  const candidates = useMemo(
    () =>
      sources
        .filter(Boolean)
        // Public-folder assets are written as "/photo.png". Prefix them with
        // Vite's base so they still resolve on a GitHub Pages project site.
        .map((src) => (src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src)),
    [sourceKey]
  )
  const fallback = candidates[candidates.length - 1] ?? ''
  const [src, setSrc] = useState(fallback)

  useEffect(() => {
    let cancelled = false
    setSrc(fallback)

    const tryCandidate = (index) => {
      // Stop at the fallback: it is already displayed.
      if (cancelled || index >= candidates.length - 1) return

      const probe = new Image()
      probe.onload = () => {
        if (!cancelled) setSrc(candidates[index])
      }
      probe.onerror = () => tryCandidate(index + 1)
      probe.src = candidates[index]
    }

    tryCandidate(0)

    return () => {
      cancelled = true
    }
    // sourceKey is the stable value that identifies the candidate list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceKey])

  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (src !== fallback) setSrc(fallback)
      }}
      className={className}
      {...imgProps}
    />
  )
}
