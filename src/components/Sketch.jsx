/**
 * A personal pencil/ink sketch placed as a decorative accent. The white paper
 * background is knocked out with `mix-blend-multiply`, so the drawing settles
 * into whichever section colour it sits on.
 */
export function Sketch({ src, alt = '', className = '' }) {
  const url = `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`

  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`pointer-events-none select-none mix-blend-multiply ${className}`}
    />
  )
}
