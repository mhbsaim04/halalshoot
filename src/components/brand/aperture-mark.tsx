export function ApertureMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 200 200"
    >
      <circle
        cx="100"
        cy="100"
        r="92"
        stroke="currentColor"
        strokeOpacity=".22"
      />
      <circle
        cx="100"
        cy="100"
        r="68"
        stroke="currentColor"
        strokeOpacity=".34"
      />
      <g fill="currentColor" fillOpacity=".16">
        {Array.from({ length: 8 }, (_, index) => (
          <path
            key={index}
            d="M100 27 113 69 100 82 87 69Z"
            transform={`rotate(${index * 45} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="28" fill="#050807" />
      <circle
        cx="100"
        cy="100"
        r="17"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}
