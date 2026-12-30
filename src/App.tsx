import { useEffect, useRef, useState } from "react";
import { IntroScene } from "./components/IntroScene";
import { LegacySection } from "./components/LegacySection";
import { InnovationSection } from "./components/InnovationSection";
import { EventsSection } from "./components/EventsSection";
import { ContactSection } from "./components/ContactSection";
import { useTextParticles } from "./hooks/useTextParticles";

function App() {
  useTextParticles();
  const [destination, setDestination] = useState<string | null>(null);
  const [isTravelling, setIsTravelling] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const introAudioRef = useRef<HTMLAudioElement | null>(null);
  const warpAudioRef = useRef<HTMLAudioElement | null>(null);

  const fadeOut = (audio: HTMLAudioElement | null, duration = 700) => {
    if (!audio || audio.paused) return;
    const initialVolume = audio.volume;
    const startedAt = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      audio.volume = initialVolume * (1 - progress);
      if (progress < 1) requestAnimationFrame(step);
      else {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = initialVolume;
      }
    };
    requestAnimationFrame(step);
  };

  const toggleSound = () => {
    const intro = introAudioRef.current;
    const warp = warpAudioRef.current;
    if (soundEnabled) {
      intro?.pause();
      warp?.pause();
      setSoundEnabled(false);
      return;
    }
    setSoundEnabled(true);
    if (intro) {
      intro.volume = 0.72;
      void intro.play().then(() => {
        // Keep the intro cue focused on the opening reveal, then gently fade it.
        window.setTimeout(() => fadeOut(intro, 1800), 11200);
      }).catch(() => setSoundEnabled(false));
    }
  };

  const travelTo = (target: string) => {
    if (isTravelling) return;
    setDestination(target);
    setIsTravelling(true);
    if (soundEnabled) {
      fadeOut(introAudioRef.current, 450);
      const warp = warpAudioRef.current;
      if (warp) {
        warp.pause();
        warp.currentTime = 0;
        warp.volume = 0.92;
        void warp.play().catch(() => undefined);
        window.setTimeout(() => fadeOut(warp, 650), 2450);
      }
    }
    window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1850);
    window.setTimeout(() => {
      setIsTravelling(false);
      setDestination(null);
    }, 3200);
  };

  useEffect(() => {
    const particles = document.querySelector(".particles");
    const onMove = (event: PointerEvent) => {
      const mouseX = event.clientX / window.innerWidth - .5;
      const mouseY = event.clientY / window.innerHeight - .5;
      document.querySelectorAll<HTMLElement>(".particle").forEach((particle) => {
        const speed = 8 + Number(particle.dataset.speed || 12);
        particle.style.setProperty("--move-x", `${mouseX * speed}px`);
        particle.style.setProperty("--move-y", `${mouseY * speed}px`);
      });
    };
    const onScroll = () => {
      const progress = Math.max(0, Math.min(window.scrollY / window.innerHeight, 1));
      if (particles instanceof HTMLElement) {
        particles.style.transform = `translateY(${-progress * 60}px)`;
        particles.style.opacity = String(1 - progress * .3);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {isTravelling && (
        <div className="bifrost-warp" role="status" aria-live="polite" aria-label={`Travelling to ${destination}`}>
          <div className="warp-vignette" />
          <div className="warp-stars">
            {Array.from({ length: 72 }, (_, i) => (
              <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${(i % 13) * -0.11}s`, height: `${38 + (i % 7) * 24}px` }} />
            ))}
          </div>
          <div className="warp-tunnel">
            <div className="warp-ring ring-a" /><div className="warp-ring ring-b" />
            <div className="warp-ring ring-c" /><div className="warp-ring ring-d" />
            <div className="warp-ring ring-e" />
            <div className="warp-rainbow-arc arc-a" /><div className="warp-rainbow-arc arc-b" />
            <div className="warp-rainbow-arc arc-c" /><div className="warp-rainbow-arc arc-d" />
            <div className="warp-core" />
          </div>
          <div className="warp-destination"><span>REALM TRANSIT · BIFRÖST</span><strong>{destination?.toUpperCase()}</strong></div>
          <div className="warp-flash" />
        </div>
      )}
      <audio ref={introAudioRef} src="/audio/konark-intro.mp3" preload="auto" />
      <audio ref={warpAudioRef} src="/audio/bifrost-warp.mp3" preload="auto" />
      <button
        className={`sound-toggle ${soundEnabled ? "is-on" : ""}`}
        onClick={toggleSound}
        aria-label={soundEnabled ? "Turn sound off" : "Turn sound on"}
        title={soundEnabled ? "Mute cinematic audio" : "Enable cinematic audio"}
      >
        <span className="sound-toggle-icon">{soundEnabled ? "♫" : "♪"}</span>
        <span>{soundEnabled ? "SOUND ON" : "ENABLE SOUND"}</span>
      </button>
      <IntroScene />
      <LegacySection onNavigate={travelTo} />
      <InnovationSection />
      <EventsSection />
      <ContactSection />
    </>
  );
}

export default App;
