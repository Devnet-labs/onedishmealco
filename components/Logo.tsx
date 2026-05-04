export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" fill="currentColor" fillOpacity="0.1"/>
      <path d="M48 25 C30 25, 25 40, 25 50 C25 60, 30 75, 50 75 C70 75, 75 60, 75 50 C75 40, 70 25, 52 25" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
      <circle cx="50" cy="50" r="8" fill="currentColor"/>
    </svg>
  );
}
