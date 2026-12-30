interface ShieldLogoProps {
  className?: string;
}

export function ShieldLogo({ className = 'w-7 h-7' }: ShieldLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L5.5 8V17.2C5.5 25.05 10.82 32.16 18 34C25.18 32.16 30.5 25.05 30.5 17.2V8L18 3Z"
        fill="#1D4ED8"
      />
      <path
        d="M18 5.8L8.2 9.75V17.1C8.2 23.45 12.35 29.18 18 30.92V5.8Z"
        fill="#2563EB"
      />
      <path
        d="M13.2 18.2L16.4 21.4L23.2 14.2"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
