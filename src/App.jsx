
import { useState } from "react";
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

function App() {
  const [currentPage, setCurrentPage] = useState("opening");

  return (
    <>
      <TouchHeartEngine />

      <AnimatePresence mode="wait">

        {/* PAGE 1: OPENING */}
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
                <Sparkles size={13} /> A LITTLE PLACE MADE WITH LOVE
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
                onClick={() => setCurrentPage("portrait")}
              >
                Enter our world <Heart size={16} />
              </motion.button>

              <div className="bottom-note">
                <ArrowDown size={14} />
                <span>MADE WITH ALL MY HEART</span>
              </div>
            </motion.div>

            <div className="corner-text">JUST FOR YOU ♡</div>
          </motion.main>

        ) : currentPage === "portrait" ? (

          /* PAGE 2: AASVI PARTICLE PORTRAIT */
          <motion.main
            key="portrait"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 1 }}
            style={{
              position: "relative",
              width: "100%",
              height: "100svh",
              minHeight: "550px",
              overflow: "hidden",
              background: "#050307",
            }}
          >
            <AsciiPortrait />

            <div
              style={{
                position: "absolute",
                top: "8%",
                left: "0",
                width: "100%",
                textAlign: "center",
                pointerEvents: "none",
                zIndex: 5,
                padding: "0 15px",
              }}
            >
              <p
                style={{
                  color: "#ff9abf",
                  fontSize: "11px",
                  letterSpacing: "5px",
                  marginBottom: "12px",
                }}
              >
                A LITTLE UNIVERSE OF MY OWN
              </p>

              <h1
                style={{
                  color: "#fff2f4",
                  fontFamily: "Georgia, serif",
                  fontSize: "clamp(32px, 6vw, 58px)",
                  fontWeight: "400",
                  textShadow: "0 0 25px #ff2d75",
                  margin: 0,
                }}
              >
                Just You, Aasvi ♡
              </h1>

              <p
                style={{
                  color: "#d9b4c8",
                  fontSize: "13px",
                  letterSpacing: "2px",
                  marginTop: "12px",
                }}
              >
                MY FAVOURITE PERSON IN THIS UNIVERSE
              </p>
            </div>

            <button
              onClick={() => setCurrentPage("opening")}
              style={{
                position: "absolute",
                top: "20px",
                left: "20px",
                zIndex: 10,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#fff",
                padding: "10px 15px",
                borderRadius: "30px",
                cursor: "pointer",
              }}
            >
              <ArrowLeft size={14} /> Back
            </button>

            <motion.button
              onClick={() => setCurrentPage("story")}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              style={{
                position: "absolute",
                bottom: "7%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 10,
                display: "flex",
                alignItems: "center",
                gap: "10px",
                whiteSpace: "nowrap",
                padding: "14px 26px",
                borderRadius: "40px",
                border: "1px solid rgba(255,154,191,0.6)",
                background: "linear-gradient(135deg, #ff2d75, #8c35b8)",
                color: "white",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 0 25px rgba(255,45,117,0.35)",
              }}
            >
              Explore our love story
              <ArrowRight size={16} />
            </motion.button>

          </motion.main>

        ) : (

          /* PAGE 3: OUR LOVE STORY */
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
              onClick={() => {
                setCurrentPage("opening");
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              <ArrowLeft size={15} />
              Back to beginning
            </button>

            <Timeline />
            <Chapters />
            <Memories />
            <SurpriseZone />

          </motion.main>
        )}

      </AnimatePresence>
    </>
  );
}

export default App;
