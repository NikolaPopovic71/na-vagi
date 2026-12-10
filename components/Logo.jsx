// Znak "Na vagi": vaga u ravnoteži. Boja dolazi iz CSS-a (currentColor).
export default function Logo({ size = 22 }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="16" cy="6" r="1.8" fill="currentColor" stroke="none" />
      <path d="M16 7.5V25" strokeWidth="2.4" />
      <path d="M5.5 10h21" strokeWidth="2.4" />
      <path d="M11 26h10" strokeWidth="2.4" />
      <path d="M7 10.5 3.6 18M7 10.5l3.4 7.5M25 10.5 21.6 18M25 10.5l3.4 7.5" strokeWidth="1.5" />
      <path d="M2.6 18h8.8a4.4 3.6 0 0 1-8.8 0z" fill="currentColor" stroke="none" />
      <path d="M20.6 18h8.8a4.4 3.6 0 0 1-8.8 0z" fill="currentColor" stroke="none" />
    </svg>
  );
}
