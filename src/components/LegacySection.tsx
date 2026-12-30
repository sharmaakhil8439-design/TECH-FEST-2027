import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { Navbar } from "./Navbar";

const WHEEL = "/assets/Konark'27.png";

export function LegacySection({ onNavigate }: { onNavigate: (target: string) => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wheelRef = useRef<HTMLImageElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const particleSpecs = useMemo(() => Array.from({ length: 120 }, (_, i) => ({
    id: i,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    size: `${Math.random() * 2.5 + .5}px`,
    opacity: Math.random() * .55 + .25,
  })), []);

  useEffect(() => {
    const section = sectionRef.current;
    const wheel = wheelRef.current;
    if (!section || !wheel) return;

    let raf = 0;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      wheel.style.transform = `translate(${x * 18}px, ${y * 18}px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) rotate(${x * 5}deg)`;
    };
    const onLeave = () => { wheel.style.transform = "translate(0,0) rotateX(0) rotateY(0) rotate(0)"; };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const progress = Math.max(0, Math.min(window.scrollY / window.innerHeight, 1));
        setScrollProgress(progress);
      });
    };
    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="legacy" id="home" ref={sectionRef}>
      <Navbar onNavigate={onNavigate} />
      <div className="particles" aria-hidden="true">
        {particleSpecs.map((particle) => (
          <span className="particle" key={particle.id} style={{
            "--x": particle.x, "--y": particle.y, "--size": particle.size,
            "--opacity": particle.opacity, "--move-x": "0px", "--move-y": "0px",
          } as CSSProperties} />
        ))}
      </div>
      <motion.div className="legacy-content" id="about" style={{
        opacity: 1 - scrollProgress * 1.4,
        transform: `translateY(calc(-50% - ${scrollProgress * 40}px)) translateX(${-scrollProgress * 100}px)`,
      }}>
        <span className="section-number">01 — THE LEGACY</span>
        <h2>THE SUN<br />WAS NOT JUST<br /><span>WORSHIPPED.</span></h2>
        <p>It was engineered into stone. A monument where architecture, astronomy and human imagination moved as one.</p>
        <a className="legacy-btn" href="#innovation">EXPLORE THE LEGACY <span>→</span></a>
      </motion.div>
      <motion.div className="legacy-visual" style={{
        opacity: 1 - scrollProgress * .25,
        transform: `translateY(-50%) scale(${1 + scrollProgress * .18})`,
      }}>
        <div className="visual-glow" />
        <img ref={wheelRef} src={WHEEL} className="legacy-wheel" alt="Intricate Konark wheel" />
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      </motion.div>
      <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><div className="scroll-dot" /></div></div>
    </section>
  );
}
