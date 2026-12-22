"use client";

import { useEffect, useRef, useState } from "react";

type PhotoMoment = {
  type: "photo";
  id: string;
  src: string;
  alt: string;
  caption: string;
  shape: "landscape" | "portrait";
  position?: string;
};

type QuoteMoment = {
  type: "quote";
  id: string;
  message: string;
};

type Moment = PhotoMoment | QuoteMoment;

const FALLBACK_PHOTO = "/images/Gallerynidhi2.jpeg";

// Add as many photo objects as you want. Put each image in public/images/.
// If a new image is not uploaded yet, the existing Nidhi photo is shown instead.
const moments: Moment[] = [
  {
    type: "photo",
    id: "memory-1",
    src: FALLBACK_PHOTO,
    alt: "Nidhi's beautiful memory",
    caption: "#MyFavouritePerson",
    shape: "landscape",
    position: "center 35%",
  },
  {
    type: "quote",
    id: "wish-1",
    message:
      "I tried to choose my favourite picture of you, but I ended up smiling at every single one. ♡",
  },
  {
    type: "photo",
    id: "memory-2",
    src: "/images/Galllerynidhi1.jpeg",
    alt: "My beautiful Nidhi",
    caption: "#MyBeautifulGirl",
    shape: "portrait",
    position: "center 25%",
  },
  {
    type: "photo",
    id: "memory-3",
    src: "/images/Gallerynidhi9.jpeg",
    alt: "Nidhi's lovely moments",
    caption: "#MyHappiness",
    shape: "landscape",
    position: "center 30%",
  },
  {
    type: "photo",
    id: "memory-4",
    src: "/images/Gallerynidhi3.jpeg",
    alt: "Nidhi's beautiful portrait",
    caption: "#ThatSmile",
    shape: "portrait",
    position: "center 25%",
  },
  {
    type: "quote",
    id: "wish-2",
    message:
      "You know what I love most about you? How naturally you make me feel cared for, understood and loved. ♡",
  },
  {
    type: "photo",
    id: "memory-5",
    src: "/images/Gallerynidhi5.jpeg",
    alt: "A favourite memory of Nidhi",
    caption: "#MyLittleWorld",
    shape: "landscape",
    position: "center 30%",
  },
  {
    type: "photo",
    id: "memory-6",
    src: "/images/Gallerynidhi4.jpeg",
    alt: "Nidhi enjoying a beautiful day",
    caption: "#SimplyPrecious",
    shape: "portrait",
    position: "center 28%",
  },
  {
    type: "photo",
    id: "memory-7",
    src: "/images/Gallerynidhi8.jpeg",
    alt: "Nidhi's happy moments",
    caption: "#MyHeartIsYours",
    shape: "landscape",
    position: "center 34%",
  },
  {
    type: "quote",
    id: "wish-3",
    message:
      "My birthday wish for you is simple. May life give you as much happiness as you’ve brought into mine. ♡",
  },
  {
    type: "photo",
    id: "memory-8",
    src: "/images/Gallerynidhi6.jpeg",
    alt: "My beautiful birthday girl",
    caption: "#MyBirthdayGirl",
    shape: "portrait",
    position: "center 25%",
  },
  {
    type: "photo",
    id: "memory-9",
    src: "/images/nidhi-9.jpg",
    alt: "A special memory with Nidhi",
    caption: "#AlwaysYou",
    shape: "landscape",
    position: "center 30%",
  },
  {
    type: "photo",
    id: "memory-10",
    src: "/images/Gallerynidhi7.jpeg",
    alt: "The girl I want to spend my life with",
    caption: "#MyForever",
    shape: "portrait",
    position: "center 25%",
  },
];
function GalleryPhoto({ moment }: { moment: PhotoMoment }) {
  const [imageSrc, setImageSrc] = useState(moment.src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImageSrc(moment.src);
    setFailed(false);
  }, [moment.src]);

  if (failed) {
    return <div className="nhg-photoFallback">Nidhi ♡</div>;
  }

  return (
    <img
      src={imageSrc}
      alt={moment.alt}
      style={{ objectPosition: moment.position ?? "center" }}
      loading="lazy"
      draggable={false}
      onError={() => {
        if (imageSrc === FALLBACK_PHOTO) setFailed(true);
        else setImageSrc(FALLBACK_PHOTO);
      }}
    />
  );
}

export default function HangingPhotoGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeFrame, setActiveFrame] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateButtons = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      setCanPrev(track.scrollLeft > 4);
      setCanNext(track.scrollLeft < maxScroll - 4);

      const cards = Array.from(track.querySelectorAll<HTMLElement>(".nhg-card"));
      const firstLeft = cards[0]?.offsetLeft ?? 0;
      let index = 0;
      cards.forEach((card, i) => {
        if (card.offsetLeft - firstLeft <= track.scrollLeft + 16) index = i;
      });
      setActiveFrame(index + 1);
    };

    updateButtons();
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(updateButtons)
      : null;
    resizeObserver?.observe(track);

    return () => {
      track.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
      resizeObserver?.disconnect();
    };
  }, []);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".nhg-card"));
    if (!cards.length) return;

    // Move to the nearest *next card*, not an arbitrary number of pixels.
    // Works with mixed portrait/landscape cards and CSS scroll snapping.
    const firstLeft = cards[0].offsetLeft;
    const positions = cards.map((card) => card.offsetLeft - firstLeft);
    const current = track.scrollLeft;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const target = direction === 1
      ? positions.find((x) => x > current + 12) ?? maxScroll
      : [...positions].reverse().find((x) => x < current - 12) ?? 0;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: Math.max(0, Math.min(target, maxScroll)),
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section className="nhg-section" aria-label="Nidhi's hanging photo memories">
      <h2 className="nhg-sr-only">Nidhi's Beautiful Memories</h2>
      <div className="nhg-rail" aria-hidden="true" />

      <div
        className="nhg-track"
        ref={trackRef}
        tabIndex={0}
        aria-label="Nidhi's memories. Swipe or use previous and next buttons."
      >
        {moments.map((moment) => (
          <article
            key={moment.id}
            className={`nhg-card ${moment.type === "quote" ? "nhg-card--quote" : moment.shape === "landscape" ? "nhg-card--landscape" : "nhg-card--portrait"}`}
          >
            <span className="nhg-hook" aria-hidden="true" />
            <div className="nhg-frame">
              <div className="nhg-mat">
                {moment.type === "photo" ? (
                  <>
                    <div className="nhg-photoWindow">
                      <GalleryPhoto moment={moment} />
                    </div>
                    <p className="nhg-caption">{moment.caption}</p>
                  </>
                ) : (
                  <div className="nhg-quoteContent">
                    <span className="nhg-quoteMark" aria-hidden="true">❦</span>
                    <p>{moment.message}</p>
                    <span className="nhg-quoteFooter">With love, for Nidhi ♡</span>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="nhg-controls">
        <p>Explore Nidhi's memories ♡ <span className="nhg-count">{activeFrame} / {moments.length}</span></p>
        <div className="nhg-buttons">
          <button type="button" onClick={() => move(-1)} disabled={!canPrev} aria-label="Previous photo frame">‹</button>
          <button type="button" onClick={() => move(1)} disabled={!canNext} aria-label="Next photo frame">›</button>
        </div>
      </div>
    </section>
  );
}
