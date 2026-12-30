import { ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <footer className="contact-section" id="contact">
      <span className="section-number">04 — BE PART OF THE LEGACY</span>
      <h2>IDEAS HAVE<br /><span>NO BOUNDARIES.</span></h2>
      <p>Join the convergence of heritage, technology and imagination.</p>
      <a href="mailto:team.iconnect@gjust.org" className="legacy-btn">CONNECT WITH US <ArrowRight size={16} /></a>
      <div className="contact-footer"><span>TECH FEST</span><span>WHERE HERITAGE MEETS INNOVATION</span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  );
}
