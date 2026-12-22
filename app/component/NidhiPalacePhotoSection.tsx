
"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  photoSrc?: string;
};

export default function NidhiPalacePhotoSection({
  photoSrc = "/images/4thimgne.jpeg",
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !("IntersectionObserver" in window)) {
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
      { threshold: 0.16 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setFailed(false);
  }, [photoSrc]);

  return (
    <section
      ref={sectionRef}
      className={`npp-section ${
        visible ? "npp-visible" : ""
      }`}
      aria-label="Nidhi's Palace Photo"
    >
      <div className="npp-scene">

        {/* FULL PALACE BACKGROUND */}
        <img
          src="/images/nidhi main.png"
          className="npp-background"
          alt="Royal Palace Garden"
          loading="lazy"
        />

        {/* NIDHI PHOTO INSIDE GOLDEN BOARD */}
        <div className="npp-photo-area">
          {failed ? (
            <div className="npp-photo-fallback">
              Nidhi ♡
            </div>
          ) : (
            <img
              src={photoSrc}
              className="npp-photo"
              alt="Nidhi"
              loading="lazy"
              onError={() => setFailed(true)}
            />
          )}
        </div>

      </div>
    </section>
  );
}
