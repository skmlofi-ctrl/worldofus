
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Heart,
  Sparkles,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import FloatingHearts from "./components/FloatingHearts";
import Timeline from "./components/Timeline";
import Chapters from "./components/Chapters";
import Memories from "./components/Memories";
import SurpriseZone from "./components/SurpriseZone";
import TouchHeartEngine from "./components/TouchHeartEngine";
import AsciiPortrait from "./components/AsciiPortrait";

import "./styles.css";

// ========================================
// RELATIONSHIP START DATE
// ========================================

const RELATIONSHIP_START = new Date("2026-01-10T18:45:00+05:30");

// ========================================
// LIVE RELATIONSHIP COUNTER
// ========================================

function calculateRelationshipTime(now) {
  // Total elapsed time since 10 January 2026, 6:45 PM (IST).
  // Days are cumulative; hours, minutes and seconds show the remaining time.
  const elapsedMilliseconds = Math.max(
    0,
    now.getTime() - RELATIONSHIP_START.getTime()
  );

  const totalSeconds = Math.floor(elapsedMilliseconds / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function LiveRelationshipCounter() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const time = calculateRelationshipTime(now);

  const pad = (number) => String(number).padStart(2, "0");

  return (
    <>

      <motion.aside
        className="live-counter"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="counter-heading">
          <span>♡ OUR TIME TOGETHER</span>

          <span className="counter-live">
            <span className="counter-live-dot" />
            LIVE
          </span>
        </div>

        <div className="counter-days-total">
          <strong>{time.days.toLocaleString("en-IN")}</strong>
          <span>Days Together</span>
        </div>

        <div className="counter-grid">
          <CounterUnit value={time.hours} label="HOURS" pad={pad} />
          <CounterUnit value={time.minutes} label="MINS" pad={pad} />
          <CounterUnit value={time.seconds} label="SECS" pad={pad} />
        </div>

        <div className="counter-footer">
          <Heart size={10} fill="currentColor" />
          {" "}Every second is a memory ♡
        </div>
      </motion.aside>
    </>
  );
}

function CounterUnit({ value, label, pad }) {
  return (
    <div className="counter-unit">
      <div className="counter-number">{pad(value)}</div>
      <div className="counter-label">{label}</div>
    </div>
  );
}

// ========================================
// MAIN WEBSITE
// ========================================

function App() {
  const [currentPage, setCurrentPage] = useState("opening");

  const changePage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <>
      {/* HEART INTERACTION */}
      <TouchHeartEngine />

      {/* GLOBAL COUNTER - VISIBLE ON EVERY PAGE */}
      <LiveRelationshipCounter />

      <AnimatePresence mode="wait">

        {/* =================================
            PAGE 1 - OPENING
        ================================= */}

        {currentPage === "opening" ? (
          <motion.main
            className="opening"
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.9 }}
          >
            <div className="glow glow-one" />
            <div className="glow glow-two" />

            <motion.div
              className="content"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5 }}
            >
              <motion.div
                className="heart-icon"
                animate={{ scale: [1, 1.12, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Heart fill="currentColor" size={25} />
              </motion.div>

              <p className="eyebrow">
                <Sparkles size={13} />
                A LITTLE PLACE MADE WITH LOVE
              </p>

              <h1>
                World <span>of Us</span>
              </h1>

              <p className="subtitle">
                In a world full of billions of people,
                <br />
                somehow, my favourite person is you.
              </p>

              <div className="date-line">
                <span />
                10 JANUARY 2026
                <span />
              </div>

              <motion.button
                className="start-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => changePage("portrait")}
              >
                Enter our world
                <Heart size={16} />
              </motion.button>

              <div className="bottom-note">
                <ArrowDown size={14} />
                <span>MADE WITH ALL MY HEART</span>
              </div>
            </motion.div>

            <div className="corner-text">
              JUST FOR YOU ♡
            </div>
          </motion.main>

        ) : currentPage === "portrait" ? (

          /* =================================
              PAGE 2 - PORTRAIT
          ================================= */

          <motion.main
            key="portrait"
            className="portrait-page"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 1 }}
            style={{
              position: "relative",
              width: "100%",
              minHeight: "100vh",
              minHeight: "100dvh",
              overflow: "hidden",
              background: "#050307",
            }}
          >
            <AsciiPortrait />

            <div className="portrait-heading">
              <p className="portrait-kicker">
                A LITTLE UNIVERSE OF MY OWN
              </p>

              <h1 className="portrait-title">
                Just You, Aasvi ♡
              </h1>

              <p className="portrait-caption">
                MY FAVOURITE PERSON IN THIS UNIVERSE
              </p>
            </div>

            <button
              className="portrait-back"
              onClick={() => changePage("opening")}
            >
              <ArrowLeft size={14} />
              Back
            </button>

            <motion.button
              className="portrait-next"
              onClick={() => changePage("story")}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore our love story
              <ArrowRight size={16} />
            </motion.button>
          </motion.main>

        ) : (

          /* =================================
              PAGE 3 - OUR STORY
          ================================= */

          <motion.main
            className="story-page"
            key="story"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            <FloatingHearts />

            <button
              className="timeline-back"
              onClick={() => changePage("opening")}
            >
              <ArrowLeft size={15} />
              Back to beginning
            </button>

            {/* EXISTING ORIGINAL SECTIONS */}

            <Timeline />

            <Chapters />

            <Memories />

            <SurpriseZone />

            {/* FINAL LOVE LETTER */}

            <motion.section
              className="closing-note"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <p className="closing-eyebrow">
                ONE LAST THING, BBYY
              </p>

              <Heart
                fill="currentColor"
                size={28}
                className="closing-heart"
              />

              <h2>
                You are my favourite
                <br />
                <em>part of every day.</em>
              </h2>

              <p>
                Someday, we might forget some dates.
                But I hope I never forget your little habits,
                your favourite bottom part of the ice cream,
                your rage bites, and the way you guide me
                when I lose my way.
              </p>

              <p>
                I don't promise that every day will be perfect.
                But I promise that I want to keep making memories,
                understanding you, growing with you and choosing you.
              </p>

              <div className="closing-signature">
                Eleven months down. A lifetime of memories to go.

                <span>
                  Forever yours, Sunny ♡
                </span>
              </div>

              <button
                className="closing-return"
                onClick={() => changePage("opening")}
              >
                <Heart size={15} fill="currentColor" />
                Visit our beginning
              </button>
            </motion.section>

          </motion.main>
        )}

      </AnimatePresence>
    </>
  );
}

export default App;
