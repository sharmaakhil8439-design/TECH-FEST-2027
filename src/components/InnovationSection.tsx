import { motion } from "motion/react";

export function InnovationSection() {
  return (
    <section className="innovation" id="innovation">
      <div className="tech-visual">
        <div className="tech-ring ring-1" /><div className="tech-ring ring-2" /><div className="tech-ring ring-3" />
        <div className="tech-core"><span>27</span></div>
        {Array.from({ length: 7 }, (_, i) => <div className={`tech-node node-${i + 1}`} key={i} />)}
      </div>
      <div className="innovation-number">02 — HERITAGE × TECHNOLOGY</div>
      <motion.div className="innovation-content" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
        <h2>BUILT IN<br /><span>STONE.</span><br />REIMAGINED<br />IN CODE.</h2>
        <p>From ancient engineering to modern innovation, TECH FEST brings together ideas, technology and imagination.</p>
      </motion.div>
      <div className="innovation-symbol"><span>&lt;/&gt;</span></div>
    </section>
  );
}

const event = {
  number: "01 / 18",
  category: "INNOVATION",
  title: "VISIONATHON",
  tagline: "Imagine. Innovate. Transform.",
};
