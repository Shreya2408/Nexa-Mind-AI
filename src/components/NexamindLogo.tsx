interface NexamindLogoProps {
  className?: string;
}

export function NexamindLogo({ className = 'h-9 w-9' }: NexamindLogoProps) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <path
            d="M60 12 C69 27, 74 42, 60 54 C46 42, 51 27, 60 12 Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle
            cx="60"
            cy="28.5"
            r="3.2"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        </g>
      ))}
      <circle
        cx="60"
        cy="60"
        r="11.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeOpacity="0.7"
      />
    </svg>
  );
}
