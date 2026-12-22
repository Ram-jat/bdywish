"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const letters = [
  {
    eyebrow: "29 DECEMBER 2026  ·  ONLY FOR YOU",
    title: "Happy Birthday,",
    name: "My Beautiful Nidhi ♡",

    paragraphs: [
      "While making this little surprise for you, I kept imagining the smile on your face when you opened it. And honestly, just the thought of making you happy kept me smiling the whole time.",

      "On your birthday, I wish you a life filled with peace, happiness and everything you quietly pray for. May every dream of yours come true, even the ones you’ve never told anyone about. I hope life gives you countless reasons to smile.",
    ],

    promise:
      "The way you care for me, even in the smallest ways, reminds me every day how lucky I am to have you in my life. ♡",

    signature: "With all my love, Rahul ♡",
  },

  {
    eyebrow: "SOMETHING FROM THE DEPTHS OF MY HEART",
    title: "To the Love of My Life,",
    name: "My Nidhi ♡",

    paragraphs: [
      "It’s been almost a year, and I still remember that beautiful morning. You were asleep, and I sat beside you, gently reached under your blanket to wake you, held your hand and softly touched your nose. I could have spent hours just looking at you. I wished time would stand still.",

      "And when I was leaving, you came outside to see me. You probably have no idea how much that little moment meant to me. Even today, remembering that morning brings a smile to my face.",

      "Nidhi, I want to build a little world with you. I want to wake up beside you, share silly arguments, watch your dreams come true and hold your hand through every chapter of our lives.",

      "My sweetest dream is to see you dressed as my bride someday, lean closer to you and whisper the same words I said in that lift at your sister’s wedding…",
    ],

    promise:
      "“Tum bahut acchi lag rahi ho.” ♥",

    signature:
      "Happy Birthday, my love. Forever yours, Rahul ♡",
  },
];

type RevealStyle = CSSProperties;

function LetterScroll({
  index,
  progress,
}: {
  index: number;
  progress: number;
}) {
  const letter = letters[index];
  const open = clamp(progress / 0.90);
  const fade = (from: number, to: number): RevealStyle => {
    const t = clamp((open - from) / (to - from));
    return {
      opacity: t,
      transform: `translateY(${Math.round((1 - t) * 14)}px)`,
    };
  };

  return (
    <div
      className={`nblv-sticky ${index === 1 ? "nblv-second-letter" : ""
        }`}
    >
      <div className="nblv-star nblv-star--left" aria-hidden="true">✧</div>
      <div className="nblv-star nblv-star--right" aria-hidden="true">✧</div>
      <div className="nblv-scroll" style={{ "--nblv-open": open } as CSSProperties}>
        {/* The top spool remains stationary as the scroll unfolds. */}
        <div className="nblv-roller nblv-roller--top" aria-hidden="true">
          <span className="nblv-roller-tip nblv-roller-tip--left" />
          <span className="nblv-roller-cap" />
          <span className="nblv-roller-bar" />
          <span className="nblv-roller-cap" />
          <span className="nblv-roller-tip nblv-roller-tip--right" />
        </div>

        {/* The paper reveals from its top edge. The bottom spool follows that edge. */}
        <article
          className="nblv-paper"
          style={{ clipPath: `inset(0 0 ${(1 - open) * 100}% 0)` }}
          aria-label={`Part ${index + 1} of Nidhi's birthday letter`}
        >
          <div className="nblv-paper-content">
            <p className="nblv-eyebrow" style={fade(0.05, 0.22)}>{letter.eyebrow}</p>
            <h2 className="nblv-title" style={fade(0.17, 0.36)}>
              {letter.title}<span>{letter.name}</span>
            </h2>
            <div className="nblv-heart-divider" style={fade(0.3, 0.45)} aria-hidden="true">✦ &nbsp; ♡ &nbsp; ✦</div>
            {letter.paragraphs.map((paragraph, i) => (
              <p className="nblv-paragraph" key={i} style={fade(0.32 + i * 0.11, 0.46 + i * 0.11)}>
                {paragraph}
              </p>
            ))}
            <p className="nblv-promise" style={fade(0.73, 0.87)}>{letter.promise}</p>
            <p className="nblv-sign" style={fade(0.8, 0.92)}>{letter.signature}</p>
            <img
              className="nblv-lotus"
              src="/images/nidhi-love/lotus-divider.svg"
              alt=""
              aria-hidden="true"
              style={fade(0.83, 0.97)}
            />
          </div>
        </article>

        <div
          className="nblv-roller nblv-roller--bottom"
          style={{
            top: `calc(
    var(--nblv-paper-top) +
    (var(--nblv-paper-height) * ${open})
  )`,
          }}
          aria-hidden="true"
        >
          <span className="nblv-roller-tip nblv-roller-tip--left" />
          <span className="nblv-roller-cap" />
          <span className="nblv-roller-bar" />
          <span className="nblv-roller-cap" />
          <span className="nblv-roller-tip nblv-roller-tip--right" />
        </div>
      </div>
      <div className="nblv-hint" style={{ opacity: clamp(1 - progress * 8) }}>
        Scroll down to open the letter <span aria-hidden="true">↓</span>
      </div>
    </div>
  );
}

export default function BirthdayLoveLetter() {
  const refs = useRef<Array<HTMLDivElement | null>>([]);
  const [progresses, setProgresses] = useState([0, 0]);

  useEffect(() => {
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      raf = 0;

      if (reduced.matches) {
        setProgresses([1, 1]);
        return;
      }

      const next = refs.current.map((node) => {
        if (!node) return 0;

        const rect = node.getBoundingClientRect();
// SECOND LETTER MOBILE AUTO HEIGHT FIX

if (
  window.innerWidth <= 768 &&
  node.querySelector(".nblv-second-letter")
) {
  const viewportHeight = window.innerHeight;

  const start = viewportHeight * 0.95;

  const end = Math.max(
    viewportHeight * 0.05,
    viewportHeight - rect.height
  );

  return clamp(
    (start - rect.top) / Math.max(1, start - end)
  );
}
        const sticky = node.querySelector<HTMLElement>(
          ".nblv-sticky"
        );

        const stickyHeight =
          sticky?.offsetHeight ?? window.innerHeight;

        const travel = Math.max(
          1,
          rect.height - stickyHeight
        );

        const startOffset = window.innerHeight * 0.18;

        return clamp(
          (startOffset - rect.top) /
          (travel + startOffset)
        );
      });

      setProgresses((old) =>
        next.some(
          (value, i) => Math.abs(value - old[i]) > 0.001
        )
          ? next
          : old
      );
    };
    const requestMeasure = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    requestMeasure();
    window.addEventListener("scroll", requestMeasure, { passive: true });
    window.addEventListener("resize", requestMeasure);
    reduced.addEventListener("change", requestMeasure);
    return () => {
      window.removeEventListener("scroll", requestMeasure);
      window.removeEventListener("resize", requestMeasure);
      reduced.removeEventListener("change", requestMeasure);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="nblv-section" aria-label="A royal birthday love letter for Nidhi">
      {letters.map((_, index) => (
        <div key={index}>
          <div
            className="nblv-track"
            ref={(el) => { refs.current[index] = el; }}
          >
            <LetterScroll index={index} progress={progresses[index] ?? 0} />
          </div>
          {index === 0 && (
            <div className="nblv-floral-break" aria-hidden="true">
              <span>✦</span>
              <img src="/images/nidhi-love/lotus-divider.svg" alt="" />
              <span>✦</span>
            </div>
          )}
        </div>
      ))}
      <p className="nblv-endnote">Made with love, just for you. ♡</p>
    </section>
  );
}
