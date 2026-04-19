"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CounterProps = {
  value: number;
  suffix?: string;
  label: string;
};

export default function Counter({ value, suffix = "", label }: CounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest))
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <div ref={ref} className="glass rounded-2xl px-4 py-5 text-left">
      <p className="text-3xl font-display text-ink">
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted">{label}</p>
    </div>
  );
}
