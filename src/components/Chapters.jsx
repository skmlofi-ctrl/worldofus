
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  LockKeyhole,
  MailOpen,
} from "lucide-react";
import { chapters } from "../data/chapters";

export default function Chapters() {
  const [activeChapter, setActiveChapter] = useState(null);
  const [completedChapters, setCompletedChapters] = useState(new Set());
  const [showSecretLetter, setShowSecretLetter] = useState(false);

  const isLastChapter = activeChapter === chapters.length - 1;
  const letterUnlocked = completedChapters.size === chapters.length;

  const markCompleted = (index) => {
    setCompletedChapters((previous) => {
      const updated = new Set(previous);
      updated.add(index);
      return updated;
    });
  };

  const nextChapter = () => {
    markCompleted(activeChapter);

    if (isLastChapter) {
      setActiveChapter(null);
      setShowSecretLetter(true);
    } else {
      setActiveChapter((current) => current + 1);
    }
  };

  const previousChapter = () => {
    if (activeChapter > 0) {
      setActiveChapter((current) => current - 1);
    }
  };

  return (
    <section className="chapters-section" id="chapters">
      <motion.div
        className="chapters-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-eyebrow">
          ELEVEN MONTHS · ELEVEN LITTLE STORIES
        </span>

        <h2>11 Chapters <span>of Us</span></h2>

        <p>
          Each chapter holds a little piece of my heart.
          <br />
          Open them, one by one.
        </p>
      </motion.div>

      <div className="chapters-grid">
        {chapters.map((chapter, index) => {
          const isActive = activeChapter === index;
          const isCompleted = completedChapters.has(index);

          return (
            <motion.button
              className={`chapter-card ${isActive ? "selected" : ""}`}
              key={chapter.number}
              onClick={() => setActiveChapter(index)}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.08,
              }}
              aria-expanded={isActive}
            >
              <span className="chapter-number">
                CHAPTER {chapter.number}
                {isCompleted ? " · ✓ READ" : ""}
              </span>

              <span className="chapter-emoji">{chapter.emoji}</span>

              <span className="chapter-title">{chapter.title}</span>

              <span className="chapter-subtitle">
                {chapter.subtitle}
              </span>

              <span className="chapter-open">
                {isCompleted ? "Read again" : "Read chapter"}
                <ArrowRight size={14} />
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="chapter-progress">
        <p>
          {completedChapters.size} OF 11 CHAPTERS COMPLETED
        </p>
        <div className="chapter-progress-track">
          <motion.div
            className="chapter-progress-fill"
            animate={{
              width: `${(completedChapters.size / chapters.length) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence>
        {activeChapter !== null && (
          <motion.div
            className="chapter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveChapter(null)}
          >
            <motion.div
              className="chapter-modal"
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
            >
              <span className="modal-chapter-number">
                CHAPTER {chapters[activeChapter].number} OF 11
              </span>

              <span className="modal-emoji">
                {chapters[activeChapter].emoji}
              </span>

              <h3>{chapters[activeChapter].title}</h3>

              <p className="modal-subtitle">
                {chapters[activeChapter].subtitle}
              </p>

              <div className="modal-divider" />

              <p className="modal-message">
                {chapters[activeChapter].message}
              </p>

              <Heart
                className="modal-heart"
                fill="currentColor"
                size={19}
              />

              <div className="chapter-navigation">
                {activeChapter > 0 && (
                  <button
                    className="modal-close"
                    onClick={previousChapter}
                  >
                    <ArrowLeft size={15} />
                    Previous
                  </button>
                )}

                <button
                  className="modal-close"
                  onClick={nextChapter}
                >
                  {isLastChapter ? (
                    <>
                      Unlock My Letter <MailOpen size={15} />
                    </>
                  ) : (
                    <>
                      Next Chapter <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {letterUnlocked && !showSecretLetter && (
          <motion.button
            className="secret-letter-trigger"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setShowSecretLetter(true)}
          >
            <MailOpen size={20} />
            Open your secret letter
            <Heart size={16} fill="currentColor" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSecretLetter && (
          <motion.div
            className="chapter-overlay secret-letter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSecretLetter(false)}
          >
            <motion.div
              className="chapter-modal secret-letter-modal"
              initial={{ opacity: 0, y: 35, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ duration: 0.45 }}
              onClick={(event) => event.stopPropagation()}
            >
              <span className="modal-chapter-number">
                A LITTLE SECRET, JUST FOR YOU
              </span>

              <MailOpen className="secret-letter-icon" size={35} />

              <h3>My Dearest Bbyy</h3>

              <p className="modal-subtitle">
                If I could choose again, I would still choose you.
              </p>

              <div className="modal-divider" />

              <div className="secret-letter-message">
                <p>
                  I don't know how to put everything I feel for you into
                  words, but I want you to know something.
                </p>

                <p>
                  You have become such a beautiful part of my life.
                  From our silly little moments to the days when things
                  get difficult, every experience has taught me something
                  about love, patience and understanding.
                </p>

                <p>
                  Thank you for holding my hand, taking care of me,
                  making me smile and showing me the right way when
                  I need it. I may not always say it perfectly, but
                  I notice all the little things you do for me.
                </p>

                <p>
                  I don't promise that every day will be perfect.
                  But I promise that I want to keep learning, growing
                  and making beautiful memories with you.
                </p>

                <p>
                  I want more laughter, more hugs, more hand-holding,
                  more silly fights and a thousand more ordinary
                  moments that become extraordinary because we're
                  together.
                </p>

                <p>
                  Happy 11 months, my love. Here's to our story,
                  and to all the chapters we haven't written yet.
                </p>
              </div>

              <Heart
                className="modal-heart"
                fill="currentColor"
                size={22}
              />

              <p className="secret-letter-signature">
                Forever yours,
                <br />
                Your Sunny ❤️
              </p>

              <button
                className="modal-close"
                onClick={() => setShowSecretLetter(false)}
              >
                Close with love <Heart size={15} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="chapters-footer">
        <Sparkles size={14} />
        EVERY CHAPTER IS A PIECE OF US
      </p>
    </section>
  );
}
