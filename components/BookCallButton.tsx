"use client";

import { loadCalendly, openCalendly } from "@/components/Calendly";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export default function BookCallButton({ className, children }: Props) {
  const warm = () => {
    loadCalendly().catch(() => {});
  };
  return (
    <button
      type="button"
      className={className}
      onPointerEnter={warm}
      onFocus={warm}
      onTouchStart={warm}
      onClick={() => openCalendly()}
    >
      {children}
    </button>
  );
}
