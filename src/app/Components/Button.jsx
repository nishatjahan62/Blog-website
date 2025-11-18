"use client"
import { useRouter } from "next/navigation";

export default function Button({ type = "primary", href, onClick, children, className }) {
  const router = useRouter();
  const colorClass =
    type === "primary"
      ? "bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90"
      : "bg-[var(--secondary)] text-black hover:bg-[var(--secondary)]/80";

  const handleClick = () => {
    if (href) router.push(href);
    if (onClick) onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`px-6 py-2 rounded-md font-semibold transition-colors duration-300 ${colorClass} ${className}`}
    >
      {children}
    </button>
  );
}
