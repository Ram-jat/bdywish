"use client";

import { useEffect, useState } from "react";

// ==========================================
// FLOATING ROSE PETALS
// ==========================================

const petals = [
  { left: "8%", delay: "0s", duration: "12s" },
  { left: "18%", delay: "2.1s", duration: "14s" },
  { left: "32%", delay: "1.3s", duration: "13s" },
  { left: "47%", delay: "3.2s", duration: "15s" },
  { left: "61%", delay: "0.9s", duration: "12s" },
  { left: "74%", delay: "2.6s", duration: "14s" },
  { left: "89%", delay: "1.6s", duration: "13s" },
];

const FIRST_COVER = "/images/baner.png";

const OPENING_DURATION = 5300;

export default function HeroBanner1() {
  const [opened, setOpened] = useState(false);

  const [canScroll, setCanScroll] = useState(false);

  // ==========================================
  // WEBSITE RELOAD FIX
  // ==========================================

  useEffect(() => {
    const [navigation] =
      performance.getEntriesByType("navigation");

    const navigationEntry =
      navigation as PerformanceNavigationTiming | undefined;

    if (
      navigationEntry?.type !== "reload" ||
      window.location.hash
    ) {
      return;
    }

    const resetScroll = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    };

    resetScroll();

    window.addEventListener("pageshow", resetScroll, {
      once: true,
    });

    return () => {
      window.removeEventListener(
        "pageshow",
        resetScroll
      );
    };
  }, []);

  // ==========================================
  // SCROLL LOCK ONLY DURING OPENING
  // ==========================================
  // ==========================================
  // MOBILE + DESKTOP SCROLL LOCK
  // ==========================================

  useEffect(() => {
    if (canScroll) return;

    const html = document.documentElement;
    const body = document.body;

    const previousStyles = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      width: body.style.width,
      height: body.style.height,
      touchAction: body.style.touchAction,
      overscrollBehavior: html.style.overscrollBehavior,
    };

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = "0";
    body.style.left = "0";
    body.style.width = "100%";
    body.style.height = "100%";
    body.style.touchAction = "pinch-zoom";

    return () => {
      html.style.overflow = previousStyles.htmlOverflow;
      html.style.overscrollBehavior =
        previousStyles.overscrollBehavior;

      body.style.overflow = previousStyles.bodyOverflow;
      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.left = previousStyles.left;
      body.style.width = previousStyles.width;
      body.style.height = previousStyles.height;
      body.style.touchAction = previousStyles.touchAction;
    };
  }, [canScroll]);

  // ==========================================
  // UNLOCK AFTER ANIMATION
  // ==========================================

  useEffect(() => {
    if (!opened || canScroll) return;

    const timer = window.setTimeout(() => {
      setCanScroll(true);
    }, OPENING_DURATION);

    return () => {
      window.clearTimeout(timer);
    };
  }, [opened, canScroll]);

  // ==========================================
  // TAP TO OPEN
  // ==========================================

  const handleOpen = () => {
    if (opened) return;

    setCanScroll(false);
    setOpened(true);
  };

  // ==========================================
  // REPLAY ANIMATION
  // ==========================================

  const handleReplay = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    setCanScroll(false);
    setOpened(false);
  };

  return (
    <section
      className={`nidhi-hero nidhi-birthday ${opened ? "nidhi-open" : ""
        }`}
      aria-label="A special birthday wish for Nidhi"
    >
      {/* ==================================
          FINAL BIRTHDAY PALACE
          ================================== */}

      <div
        className="nidhi-palace"
        aria-hidden={!opened}
      >
        <img
          src="/images/maini.png"
          className="nidhi-palaceImage"
          alt="Beautiful royal birthday palace"
          draggable={false}
        />

        <div className="nidhi-finalWish">
          <p className="nidhi-finalEyebrow">
            TO THE GIRL WHO HAS MY HEART
          </p>

          <h2>
            Happy Birthday,{" "}
            <span className="nidhi-finalName">
              Nidhi!
            </span>
          </h2>

          <p className="nidhi-finalMessage">
            You make me feel loved in so many little ways.
            <br />
            Today, I hope you feel just how deeply I love you.
          </p>

          <p className="nidhi-finalLove">
            I love you, my beautiful girl. ♡
          </p>
        </div>
      </div>

      {/* ==================================
          LEFT CURTAIN
          ================================== */}

      <div
        className="nidhi-wing nidhi-wingLeft"
        aria-hidden="true"
      >
        <img
          src="/images/left.png"
          alt=""
          draggable={false}
        />
      </div>

      {/* ==================================
          RIGHT CURTAIN
          ================================== */}

      <div
        className="nidhi-wing nidhi-wingRight"
        aria-hidden="true"
      >
        <img
          src="/images/righte.png"
          alt=""
          draggable={false}
        />
      </div>

      {/* ==================================
          TOP PANEL
          ================================== */}

      <div
        className="nidhi-panel nidhi-panelTop"
        aria-hidden="true"
      >
        <img
          src="/images/panel-top.jpg"
          alt=""
          draggable={false}
        />
      </div>

      {/* ==================================
          BOTTOM PANEL
          ================================== */}

      <div
        className="nidhi-panel nidhi-panelBottom"
        aria-hidden="true"
      >
        <img
          src="/images/panel-bottom.jpg"
          alt=""
          draggable={false}
        />
      </div>

      {/* ==================================
          CENTER CREAM CARD
          ================================== */}

      <div
        className="nidhi-centerSheet"
        aria-hidden="true"
      >
        <img
          src="/images/nidhi-center-card.jpg"
          alt=""
          draggable={false}
        />
      </div>

      {/* ==================================
          FIRST BACKGROUND IMAGE
          ================================== */}

      <div
        className="nidhi-firstCover"
        aria-hidden="true"
      >
        <img
          src={FIRST_COVER}
          alt=""
          draggable={false}
          fetchPriority="high"
        />
      </div>

      {/* ==================================
          FIRST SCREEN BIRTHDAY CONTENT
          ================================== */}

      <div
        className="nidhi-wishContent"
        aria-hidden={opened}
      >
        <div className="nidhi-wishInner">
          <p className="nidhi-eyebrow">
            FOR MY BEAUTIFUL NAINA
          </p>

          <div
            className="nidhi-ornament"
            aria-hidden="true"
          >
            ✦
          </div>

          <h1>
            Happy Birthday,
            <em>Nidhi!</em>
          </h1>

          <p className="nidhi-greeting">
            I’ve been waiting for this special day,
            just to see that beautiful smile of yours. ♡
          </p>

          <button
            className="nidhi-openButton"
            type="button"
            onClick={handleOpen}
            disabled={opened}
          >
            Open Your Surprise ♡
          </button>
        </div>
      </div>

      {/* ==================================
          FLOATING ROSE PETALS
          ================================== */}

      <div
        className="nidhi-petals"
        aria-hidden="true"
      >
        {petals.map((petal, index) => (
          <span
            key={index}
            className="nidhi-petal"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>

      {/* ==================================
          REPLAY BUTTON
          ================================== */}

      {opened && canScroll && (
        <button
          className="nidhi-replay"
          type="button"
          onClick={handleReplay}
        >
          ↻ Replay
        </button>
      )}

      {/* ==========================================
          HERO BANNER CUSTOM CSS
          ========================================== */}

      <style>{`

        /* =====================================
           HERO SECTION
        ===================================== */

        .nidhi-hero.nidhi-birthday {
          min-height: 0;
        }

        /* =====================================
           FIRST SCREEN TEXT
        ===================================== */

        .nidhi-birthday .nidhi-wishInner {
          top: min(41%, calc(100% - 320px));
          color: #703524;
        }

        .nidhi-birthday .nidhi-eyebrow {
          color: #8a572d;
          font-weight: 600;
          letter-spacing: 3px;
          margin-bottom: 10px;
        }

        .nidhi-birthday .nidhi-wishInner h1 {
          color: #810c35;
          font-weight: 400;
          line-height: 1.12;
        }

        .nidhi-birthday .nidhi-wishInner h1 em {
          display: block;
          color: #94113f;
          font-style: italic;
          margin-top: 5px;
        }

        .nidhi-birthday .nidhi-greeting {
          color: #68302c;
          font-size: clamp(15px, 1.1vw, 18px);
          max-width: 32ch;
          font-weight: 500;
          line-height: 1.5;
          text-wrap: balance;
          margin: 16px auto 20px;
        }

        /* =====================================
           BUTTON CLICK PROTECTION
        ===================================== */

        .nidhi-birthday .nidhi-openButton {
          position: relative;
          z-index: 10;

          pointer-events: auto;
          touch-action: manipulation;

          cursor: pointer;
        }

        .nidhi-birthday.nidhi-open .nidhi-wishContent,
        .nidhi-birthday.nidhi-open .nidhi-wishInner,
        .nidhi-birthday.nidhi-open .nidhi-openButton {
          pointer-events: none;
        }

        .nidhi-birthday .nidhi-firstCover,
        .nidhi-birthday .nidhi-centerSheet,
        .nidhi-birthday .nidhi-wing,
        .nidhi-birthday .nidhi-panel,
        .nidhi-birthday .nidhi-petals {
          pointer-events: none;
        }

        /* =====================================
           FINAL BIRTHDAY WISH
        ===================================== */

        .nidhi-birthday .nidhi-finalWish {
          position: absolute;

          top: max(
            3svh,
            env(safe-area-inset-top)
          );

          left: 0;
          right: 0;

          margin: auto;

          width: min(96%, 1000px);

          padding: 8px 10px 14px;

          text-align: center;

          color: #71092f;

          text-shadow: none;

          isolation: isolate;
        }

        /* =====================================
           SOFT BACKGROUND FOR READABILITY
        ===================================== */

        .nidhi-birthday .nidhi-finalWish::before {
          content: "";

          position: absolute;

          inset: -14% -4% -13%;

          z-index: -1;

          pointer-events: none;

          background: radial-gradient(
            ellipse closest-side,
            rgba(255, 246, 234, 0.94) 0%,
            rgba(255, 243, 232, 0.85) 64%,
            transparent 100%
          );
        }

        /* =====================================
           SMALL TOP TEXT
        ===================================== */

        .nidhi-birthday .nidhi-finalEyebrow {
          font-family: Georgia, serif;

          font-size: clamp(
            10px,
            1.45svh,
            14px
          );

          font-weight: 600;

          line-height: 1.3;

          letter-spacing: 0.24em;

          color: #8b3c50;

          margin: 0 0 0.5em;
        }

        /* =====================================
           HAPPY BIRTHDAY HEADING
        ===================================== */

        .nidhi-birthday .nidhi-finalWish h2 {
          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(
            34px,
            min(6vw, 8svh),
            84px
          );

          font-weight: 400;

          font-style: italic;

          line-height: 1.08;

          color: #71092f;

          margin: 0;
        }

        /* =====================================
           NIDHI NAME
        ===================================== */

        .nidhi-birthday .nidhi-finalName {
          display: inline;

          font: inherit;

          color: #95133f;
        }

        /* =====================================
           ROMANTIC MESSAGE
        ===================================== */

        .nidhi-birthday .nidhi-finalMessage {
          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(
            16px,
            min(2.1vw, 2.55svh),
            23px
          );

          font-weight: 400;

          line-height: 1.36;

          color: #53152a;

          max-width: none;

          text-wrap: balance;

          margin: 0.45em auto 0;
        }

        /* =====================================
           I LOVE YOU TEXT
        ===================================== */

        .nidhi-birthday .nidhi-finalLove {
          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(
            18px,
            2.8svh,
            26px
          );

          font-weight: 500;

          font-style: italic;

          line-height: 1.25;

          margin: 0.28em auto 0;

          color: #850d39;

          text-shadow: none;
        }

        /* =====================================
           REPLAY BUTTON FIX
        ===================================== */

        .nidhi-birthday .nidhi-replay {
          pointer-events: auto;
          touch-action: manipulation;

          cursor: pointer;

          animation-delay: 0s;
        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 700px) {

          .nidhi-birthday .nidhi-wishInner {
            left: 7%;
            width: 86%;
          }

          .nidhi-birthday .nidhi-eyebrow {
            font-size: 11px;
            letter-spacing: 2.5px;
          }

          .nidhi-birthday .nidhi-greeting {
            font-size: 15px;
            max-width: 280px;
            line-height: 1.5;
            margin: 14px auto 18px;
          }

          .nidhi-birthday .nidhi-finalWish {
            width: min(92%, 430px);

            padding: 15px 8px;

            background: linear-gradient(
              140deg,
              rgba(255, 247, 237, 0.93),
              rgba(255, 236, 229, 0.90)
            );

            border: 1px solid #fff9ef;

            border-radius: 22px;

            box-shadow:
              0 6px 24px rgba(101, 17, 38, 0.08);
          }

          .nidhi-birthday .nidhi-finalWish::before {
            display: none;
          }

          .nidhi-birthday .nidhi-finalEyebrow {
            font-size: 10px;
            letter-spacing: 2px;
            margin-bottom: 8px;
          }

          .nidhi-birthday .nidhi-finalWish h2 {
            font-size: clamp(
              30px,
              9vw,
              44px
            );

            line-height: 1.1;
          }

          .nidhi-birthday .nidhi-finalName {
            display: block;

            font-size: 1.18em;

            margin-top: 3px;
          }

          .nidhi-birthday .nidhi-finalMessage {
            font-size: clamp(
              15px,
              4.1vw,
              18px
            );

            line-height: 1.45;

            margin-top: 10px;
          }

          .nidhi-birthday .nidhi-finalLove {
            font-size: 19px;

            margin-top: 8px;
          }

          .nidhi-birthday .nidhi-replay {
            right: 14px;
            bottom: 18px;
          }

        }

        /* =====================================
           SMALL LAPTOP SCREENS
        ===================================== */

        @media
          (min-width: 701px)
          and (max-height: 720px) {

          .nidhi-birthday .nidhi-wishInner h1 {
            font-size: min(3vw, 5svh);
          }

          .nidhi-birthday .nidhi-greeting {
            margin: 10px auto;
            font-size: 15px;
          }

        }

        /* =====================================
           LANDSCAPE MOBILE
        ===================================== */

        @media (max-height: 560px) {

          .nidhi-birthday .nidhi-wishInner {
            top: 50%;
            transform: translateY(-50%);
          }

          .nidhi-birthday .nidhi-wishInner h1 {
            font-size: 24px;
          }

          .nidhi-birthday .nidhi-greeting {
            margin: 8px auto;
            font-size: 14px;
          }

          .nidhi-birthday .nidhi-ornament {
            display: none;
          }

          .nidhi-birthday .nidhi-finalWish {
            top: 2%;
            padding: 8px;
          }

          .nidhi-birthday .nidhi-finalWish h2 {
            font-size: clamp(
              23px,
              5vw,
              32px
            );
          }

          .nidhi-birthday .nidhi-finalName {
            display: inline;
            font-size: inherit;
          }

          .nidhi-birthday .nidhi-finalMessage {
            font-size: 15px;
          }

        }

      `}</style>
    </section>
  );
}