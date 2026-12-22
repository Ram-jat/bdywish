"use client";

import { useState } from "react";

const birthday = [
  { label: "DATE", value: "29" },
  { label: "MONTH", value: "DEC" },
  { label: "YEAR", value: "2026" },
];

/* ==========================================
   GOLDEN SPARKLES
========================================== */

const sparkles = [
  [12, 15], [20, 35], [29, 14],
  [34, 18], [39, 24], [47, 12],
  [52, 16], [63, 22], [70, 14],
  [73, 29], [30, 55], [69, 57],
  [41, 64], [59, 66], [85, 25],
  [90, 50], [15, 70], [80, 75],
  [45, 80], [55, 85], [25, 80],
];

/* ==========================================
   FLOWER PETALS
========================================== */

const petals = Array.from({ length: 85 }, (_, i) => ({
  id: i,
  left: (i * 37 + 7) % 100,
  delay: ((i * 17) % 45) / 10,
  duration: 3.5 + ((i * 13) % 30) / 10,
  size: 9 + ((i * 7) % 15),
  type: i % 5,
  drift: -65 + ((i * 29) % 130),
}));

/* ==========================================
   SMALL FLOWERS
========================================== */

const flowers = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: (i * 43 + 5) % 100,
  delay: ((i * 19) % 38) / 10,
  duration: 4 + ((i * 11) % 30) / 10,
  size: 16 + ((i * 7) % 17),
}));

export default function BirthdayDateSection() {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    if (revealed) return;

    setRevealed(true);
  };

  return (
    <section
      className={`nidhi-date ${
        revealed ? "nidhi-date--revealed" : ""
      }`}
      aria-label="A special birthday surprise for Nidhi"
    >
      {/* ======================================
          ORIGINAL ROYAL ARTWORK
      ====================================== */}

      <div className="nidhi-date-desktop">
        <img
          className="nidhi-date-art"
          src="/images/image.png"
          alt="Royal birthday decoration with lotus and elephants"
          draggable={false}
        />

        {/* DATE VALUES */}

        {birthday.map((part, index) => (
          <span
            key={part.label}
            className={`nidhi-date-value nidhi-date-value--${index}`}
            style={{
              transitionDelay: `${0.35 + index * 0.65}s`,
            }}
            aria-hidden="true"
          >
            {part.value}
          </span>
        ))}
      </div>

      {/* ======================================
          REVEAL BUTTON
      ====================================== */}

      <div className="nidhi-date-footer">
        {!revealed ? (
          <button
            type="button"
            className="nidhi-date-reveal-button"
            onClick={handleReveal}
          >
            <span aria-hidden="true">♡</span>

            Reveal the Date

            <span aria-hidden="true">♡</span>
          </button>
        ) : (
          <div className="nidhi-date-caption">
            <p>Nidhi’s Birthday ♡</p>

            <small>
              The day my favourite person was born.
            </small>
          </div>
        )}
      </div>

      {/* SCREEN READER ANNOUNCEMENT */}

      <span className="nidhi-date-sr" aria-live="polite">
        {revealed
          ? "Nidhi’s Birthday, 29 December 2026"
          : ""}
      </span>

      {/* ======================================
          GOLDEN SPARKLES
      ====================================== */}

      {revealed && (
        <div
          className="nidhi-date-sparkles"
          aria-hidden="true"
        >
          {sparkles.map(([left, top], index) => (
            <span
              key={index}
              className="nidhi-date-sparkle"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${index * 0.12}s`,
              }}
            >
              ✦
            </span>
          ))}
        </div>
      )}

      {/* ======================================
          ROSE PETAL RAIN
      ====================================== */}

      {revealed && (
        <div
          className="nidhi-flower-rain"
          aria-hidden="true"
        >
          {petals.map((petal) => (
            <span
              key={petal.id}
              className="nidhi-petal-fall"
              style={{
                left: `${petal.left}%`,
                animationDelay: `${petal.delay}s`,
                animationDuration: `${petal.duration}s`,
              }}
            >
              <span
                className="nidhi-petal-sway"
                style={{
                  animationDuration: `${
                    1.6 + (petal.id % 4) * 0.4
                  }s`,
                }}
              >
                <i
                  className={`nidhi-rose-petal nidhi-rose-petal--${petal.type}`}
                  style={{
                    width: `${petal.size}px`,
                    height: `${petal.size * 1.35}px`,
                    animationDuration: `${
                      1.2 + (petal.id % 5) * 0.35
                    }s`,
                  }}
                />
              </span>
            </span>
          ))}

          {/* SMALL ROTATING FLOWERS */}

          {flowers.map((flower) => (
            <span
              key={`flower-${flower.id}`}
              className="nidhi-flower-fall"
              style={{
                left: `${flower.left}%`,
                animationDelay: `${flower.delay}s`,
                animationDuration: `${flower.duration}s`,
              }}
            >
              <span
                className="nidhi-small-flower"
                style={{
                  fontSize: `${flower.size}px`,
                  color:
                    flower.id % 3 === 0
                      ? "#d91c55"
                      : flower.id % 3 === 1
                      ? "#ff91ab"
                      : "#fff1db",
                }}
              >
                ✿
              </span>
            </span>
          ))}
        </div>
      )}

      {/* ======================================
          GOLDEN LIGHT EFFECT
      ====================================== */}

      {revealed && (
        <div
          className="nidhi-date-golden-light"
          aria-hidden="true"
        />
      )}
    </section>
  );
}