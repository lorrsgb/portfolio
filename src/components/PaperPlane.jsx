/**
 * Hand-drawn paper plane, shared by the intro flight and the UI doodles.
 *
 * variant="flight"  — paper-filled, vivid terracotta (used while flying)
 * variant="doodle"  — thin terracotta sketch, matches the other doodles
 */
export function PaperPlane({ variant = 'doodle', className = '' }) {
  const isFlight = variant === 'flight'

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2.7 28 L30.7 16 L2.7 4 L2.7 13.3 L22.7 16 L2.7 18.7 Z"
        fill={isFlight ? '#FCF8F2' : 'none'}
        stroke={isFlight ? '#9E542E' : '#A66E4E'}
        strokeWidth={isFlight ? 1.4 : 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={isFlight ? 1 : 0.35}
      />
      {isFlight && (
        <path
          d="M22.7 16 L30.7 16"
          stroke="#C98B62"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.75"
        />
      )}
    </svg>
  )
}
