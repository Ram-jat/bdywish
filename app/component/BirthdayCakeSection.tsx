
"use client";

import { useEffect, useRef, useState } from "react";

export default function BirthdayCakeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`nidhi-cake-section ${
        visible ? "nidhi-cake-visible" : ""
      }`}
      aria-label="A royal birthday celebration for Nidhi"
    >
      {/* Royal Cake Background */}
      <img
        src="/images/61fade50-1b30-4a88-8b63-0b3cd13a0a78.png"
        className="nidhi-cake-background"
        alt="Royal birthday cake with flowers and elephants"
        loading="lazy"
      />

     
    </section>
  );
}
