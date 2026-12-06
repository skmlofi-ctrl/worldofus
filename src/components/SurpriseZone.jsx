
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Gift,
  Sparkles,
  HandHeart,
  Mail,
  RefreshCw,
} from "lucide-react";

const reasons = [
  "Because your smile makes my day better.",
  "Because you hold my hand and make me feel close to you.",
  "Because your childish side is my favourite.",
  "Because you know how to make me smile even on difficult days.",
  "Because you take care of me when I'm stressed.",
  "Because you guide me when I lose my way.",
  "Because even your little anger feels like a part of you.",
  "Because ordinary moments become special with you.",
  "Because you're my favourite person to annoy and be annoyed by.",
  "Because I get to call you my Bbyy. ❤️",
  "Because you're simply you.",
];

const hiddenMessages = [
  {
    title: "Open when you're sad",
    emoji: "🥺",
    message:
      "Hey Bbyy, I wish I could be right beside you and hold your hand. Please remember that you are loved, valued and never alone. Whatever is troubling you, we'll face it one little step at a time. Sending you the biggest hug. ❤️",
  },
  {
    title: "Open when you miss me",
    emoji: "🫂",
    message:
      "If you miss me, close your eyes for a moment and imagine me holding your hand. I'm probably thinking about you too. Distance or busy days cannot change how special you are to me.",
  },
  {
    title: "Open when you're angry",
    emoji: "🥹",
    message:
      "Take a deep breath, my little troublemaker. I don't want us to fight against each other. I want us to understand each other. Your feelings matter to me, and I'm always ready to listen.",
  },
  {
    title: "Open when you need a smile",
    emoji: "😂",
    message:
      "Remember your ice cream's bottom part and those legendary rage bites? Now smile, Bbyy! I hope you never lose that adorable childish side of yours. ❤️",
  },
  {
    title: "Open when you doubt yourself",
    emoji: "✨",
    message:
      "You are stronger and more capable than you sometimes think. I believe in you, and I hope you never stop believing in yourself. Keep going, my love. I'll always cheer for you.",
  },
];

export default function SurpriseZone() {
  const [reasonIndex, setReasonIndex] = useState(0);
  const [hugSent, setHugSent] = useState(false);
  const [activeMessage, setActiveMessage] = useState(null);

  const nextReason = () => {
    setReasonIndex((current) => (current + 1) % reasons.length);
  };

  return (
    <section className="surprise-section" id="surprises">
      <motion.div
        className="surprise-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-eyebrow">
          A FEW MORE LITTLE SURPRISES
        </span>

        <h2>Just for <span>You</span></h2>

        <p>
          Because one love letter is never enough.
          <br />
          Here's a little more love for you.
        </p>
      </motion.div>

      <div className="surprise-grid">

        {/* Reasons I Love You */}
        <motion.div
          className="surprise-card"
          whileHover={{ y: -5 }}
        >
          <div className="surprise-icon">
            <Heart size={23} fill="currentColor" />
          </div>

          <span className="surprise-label">
            SURPRISE 01
          </span>

          <h3>Reasons I Love You</h3>

          <p className="surprise-description">
            A little reminder of why you're so special to me.
          </p>

          <AnimatePresence mode="wait">
            <motion.p
              className="reason-message"
              key={reasonIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              "{reasons[reasonIndex]}"
            </motion.p>
          </AnimatePresence>

          <button
            className="surprise-button"
            onClick={nextReason}
          >
            Another reason <RefreshCw size={15} />
          </button>
        </motion.div>

        {/* Virtual Hug */}
        <motion.div
          className="surprise-card hug-card"
          whileHover={{ y: -5 }}
        >
          <div className="surprise-icon">
            <HandHeart size={23} />
          </div>

          <span className="surprise-label">
            SURPRISE 02
          </span>

          <h3>A Hug for You</h3>

          <p className="surprise-description">
            Whenever you need one, here's a little hug from me.
          </p>

          <motion.div
            className="hug-heart"
            animate={
              hugSent
                ? {
                    scale: [1, 1.5, 0.9, 1.2, 1],
                    rotate: [0, -12, 12, 0],
                  }
                : { scale: [1, 1.08, 1] }
            }
            transition={{ duration: hugSent ? 1 : 2, repeat: hugSent ? 0 : Infinity }}
          >
            <Heart size={48} fill="currentColor" />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.p
              className="hug-message"
              key={hugSent ? "sent" : "waiting"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {hugSent
                ? "A big warm hug for my Bbyy! 🫂❤️"
                : "Tap below to receive your hug."}
            </motion.p>
          </AnimatePresence>

          <button
            className="surprise-button"
            onClick={() => setHugSent(true)}
          >
            Send me a hug <Heart size={15} />
          </button>
        </motion.div>

        {/* Open When */}
        <motion.div
          className="surprise-card open-when-card"
          whileHover={{ y: -5 }}
        >
          <div className="surprise-icon">
            <Mail size={23} />
          </div>

          <span className="surprise-label">
            SURPRISE 03
          </span>

          <h3>Open When...</h3>

          <p className="surprise-description">
            Little messages for different moments.
          </p>

          <div className="hidden-message-list">
            {hiddenMessages.map((item, index) => (
              <button
                className="hidden-message-button"
                key={index}
                onClick={() => setActiveMessage(index)}
              >
                <span>{item.emoji}</span>
                {item.title}
                <span className="hidden-arrow">↗</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeMessage !== null && (
          <motion.div
            className="chapter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMessage(null)}
          >
            <motion.div
              className="chapter-modal"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
            >
              <span className="modal-chapter-number">
                A MESSAGE JUST FOR YOU
              </span>

              <span className="modal-emoji">
                {hiddenMessages[activeMessage].emoji}
              </span>

              <h3>{hiddenMessages[activeMessage].title}</h3>

              <div className="modal-divider" />

              <p className="modal-message">
                {hiddenMessages[activeMessage].message}
              </p>

              <Heart
                className="modal-heart"
                fill="currentColor"
                size={19}
              />

              <button
                className="modal-close"
                onClick={() => setActiveMessage(null)}
              >
                Close with love
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="surprise-footer">
        <Gift size={15} /> A LITTLE EXTRA LOVE, JUST FOR YOU
      </p>
    </section>
  );
}
