
"use client";

import { useEffect, useRef, useState } from "react";

const stories = [
  {
    title: "Where It All Began ♡",
    message:
      "At your sister’s wedding, I thought I was just capturing your pictures. Little did I know, you were quietly capturing my heart. ♡",
    photo: "/images/1stn.jpeg",
    alt: "Where our beautiful story began",
  },
  {
    title: "That Little Moment ♡",
    message:
      "I still remember telling you in the lift, “Tum bahut acchi lag rahi ho.” Maybe that was the moment I started falling for you. ♡",
    photo: "/images/n2new.jpeg",
    alt: "The moment I fell for Nidhi",
  },
  {
    title: "A Memory I Treasure ♡",
    message:
      "Holding your hand, gently touching your nose and simply looking at you. And when you came outside to see me, my heart smiled. ♡",
    photo: "/images/n3img3.jpeg",
    alt: "A beautiful memory with Nidhi",
  },
  {
    title: "The Way You Care ♡",
    message:
      "It’s been almost a year, and I still fall for the little ways you care for me. You make me feel loved without even trying. ♡",
    photo: "/images/4thimgne.jpeg",
    alt: "Nidhi's beautiful and caring heart",
  },
  {
    title: "Forever With You ♡",
    message:
      "One day, I want to hold your hand as your husband and wish you a happy birthday as my wife. That’s my sweetest dream. ♡",
    photo: "/images/5nsa.jpeg",
    alt: "My dream of forever with Nidhi",
  },
];
function BirthdayPhoto({
  src,
  alt,
  number,
}: {
  src: string;
  alt: string;
  number: number;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div className="nrs2-photo">
      {failed || !src || src === "/images/" ? (
        <span className="nrs2-placeholder">
          N
          <small>
            PHOTO {String(number).padStart(2, "0")}
          </small>
        </span>
      ) : (
        <>
          {/* BLURRED BACKGROUND */}

          <div
            className="nrs2-photoBlur"
            style={{
              backgroundImage: `url("${src}")`,
            }}
            aria-hidden="true"
          />

          {/* ORIGINAL PHOTO */}

          <img
            className="nrs2-originalPhoto"
            src={src}
            alt={alt}
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
          />
        </>
      )}
    </div>
  );
}

export default function WeddingStoryWall() {
  const rowsRef = useRef<Array<HTMLDivElement | null>>([]);

  const [visible, setVisible] = useState<boolean[]>(
    () => stories.map(() => false)
  );

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(stories.map(() => true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const index = Number(
            (entry.target as HTMLElement).dataset.index
          );

          if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= stories.length
          ) {
            continue;
          }

          setVisible((previous) => {
            if (previous[index]) return previous;

            const next = [...previous];
            next[index] = true;

            return next;
          });

          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    rowsRef.current.forEach((row) => {
      if (row) observer.observe(row);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="nrs2-section"
      aria-label="Nidhi's romantic birthday photo story"
    >
      {stories.map((story, index) => (
        <div
          key={index}
          ref={(node) => {
            rowsRef.current[index] = node;
          }}
          data-index={index}
          className={`nrs2-row nrs2-row--${index} ${
            visible[index] ? "nrs2-visible" : ""
          }`}
        >
          <article
            className={`nrs2-panel ${
              index % 2 === 0
                ? "nrs2-cream"
                : "nrs2-maroon"
            }`}
            style={{
              backgroundImage:
                `url("/images/row-${index + 1}.jpg")`,
            }}
          >
            <BirthdayPhoto
              src={story.photo}
              alt={story.alt}
              number={index + 1}
            />

            <div className="nrs2-copy">
              <h2>{story.title}</h2>

              <span
                className="nrs2-divider"
                aria-hidden="true"
              >
                — ♥ —
              </span>

              <p>{story.message}</p>
            </div>
          </article>
        </div>
      ))}
    </section>
  );
}
