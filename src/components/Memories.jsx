
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";
import { memories } from "../data/memories";
import "./Memories.css";

function Memories() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="photo-memories" id="memories">
      <div className="photo-memories-heading">
        <span>OUR LITTLE UNIVERSE</span>
        <h2>Our <em>Memories</em></h2>
        <p>13 little moments, one beautiful love story.</p>
      </div>

      <div className="photo-memories-grid">
        {memories.slice(0, 13).map((memory, index) => (
          <motion.div
            className="photo-memory-card"
            key={memory.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.06 }}
            whileHover={{ y: -7 }}
            onClick={() => setSelected(memory)}
          >
            <div className="photo-memory-image">
              <motion.img
                src={memory.image}
                alt={memory.title}
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.5 }}
              />
              <span className="photo-memory-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="photo-memory-info">
              <span>{memory.date}</span>
              <h3>{memory.title}</h3>
              <p>{memory.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="photo-memories-footer">
        A THOUSAND MEMORIES, A MILLION MORE TO COME
        <Heart size={13} fill="currentColor" />
      </p>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="photo-preview-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="photo-preview-modal"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="photo-preview-close"
                onClick={() => setSelected(null)}
              >
                <X size={21} />
              </button>

              <img src={selected.image} alt={selected.title} />

              <span>{selected.date}</span>
              <h2>{selected.title}</h2>
              <p>{selected.caption}</p>
              <Heart size={19} fill="currentColor" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Memories;
