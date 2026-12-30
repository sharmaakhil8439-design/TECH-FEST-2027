import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function EventsSection() {
  const [active, setActive] = useState(false);
  return (
    <section className="events" id="events">
      <div className="events-header">
        <span>THE TECH FEST CHRONICLES</span>
        <h2>EVENTS</h2>
        <p>WHERE IDEAS BECOME LEGACY</p>
      </div>
      <div className="event-stage">
        <motion.article className={`event-card ${active ? "active" : ""}`} data-event="visionathon" whileHover={{ y: -8 }} transition={{ duration: .35 }}>
          <div className="event-image" /><div className="event-flash" /><div className="event-wheel">◉</div>
          <div className="event-content">
            <div className="event-number">{event.number}</div>
            <div className="event-category">{event.category}</div>
            <h3>{event.title}</h3>
            <p>{event.tagline}</p>
            <button className="event-button" onClick={() => setActive(!active)}>EXPLORE EVENT <ArrowRight size={16} /></button>
          </div>
          <div className="scan-line" />
        </motion.article>
      </div>
    </section>
  );
}
