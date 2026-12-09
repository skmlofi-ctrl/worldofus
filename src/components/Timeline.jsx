
import { useState } from "react";
import {
  Heart,
  Sparkles,
  Smile,
  Infinity,
  HeartHandshake,
  PartyPopper,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { timeline } from "../data/timeline";

const icons = [
  Heart,
  Sparkles,
  Smile,
  Infinity,
  HeartHandshake,
  PartyPopper,
];

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="timeline-section" id="our-story">
      <motion.div
        className="timeline-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-eyebrow">
          EVERY MOMENT MATTERS
        </span>

        <h2>
          Our little <span>story</span>
        </h2>

        <p>
          Every little moment brought us here.
          And this is only the beginning.
        </p>
      </motion.div>

      <div className="timeline-list">
        {timeline.map((item, index) => {
          const Icon = icons[index % icons.length];
          const isOpen = activeIndex === index;

          return (
            <motion.div
              className={`timeline-item ${isOpen ? "active" : ""}`}
              key={`${item.date}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.05 }}
            >
              <div className="timeline-marker">
                <Icon size={18} />
              </div>

              <button
                className="timeline-card"
                onClick={() =>
                  setActiveIndex(isOpen ? null : index)
                }
                aria-expanded={isOpen}
              >
                <span className="timeline-date">
                  {item.date}
                </span>

                <span className="timeline-title">
                  {item.title}
                </span>

                <span className="timeline-subtitle">
                  {item.subtitle}
                </span>

                <span className="timeline-expand">
                  {isOpen ? "Close memory" : "Open memory"}

                  <ChevronDown
                    size={15}
                    className={isOpen ? "rotated" : ""}
                  />
                </span>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="timeline-message"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <span className="message-line" />

                      <p>{item.message}</p>

                      <Heart
                        size={15}
                        fill="currentColor"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          );
        })}
      </div>

      <p className="timeline-ending">
        <Heart size={14} fill="currentColor" />
        OUR STORY IS STILL BEING WRITTEN
      </p>
    </section>
  );
}
