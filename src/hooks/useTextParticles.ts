import { useEffect } from "react";

const TEXT_SELECTOR = [
  ".navbar a", ".navbar button", ".hero-copy .eyebrow", ".hero-copy .intro-line",
  ".hero-copy h1", ".hero-copy .hero-description", ".hero-copy .hero-meta span",
  ".section-number", ".innovation-number", ".innovation-content h2",
  ".innovation-content p", ".events-header span", ".events-header h2",
  ".events-header p", ".event-number", ".event-category", ".event-content h3",
  ".event-content p", ".event-button", ".legacy-content h2", ".legacy-content p",
  ".legacy-btn", ".contact-section h2", ".contact-section p", ".contact-footer span",
  ".contact-footer a", ".logo", ".menu-btn"
].join(",");

export function useTextParticles() {
  useEffect(() => {
    const cooldown = new WeakMap<HTMLElement, number>();

    const burst = (target: HTMLElement) => {
      if (target.dataset.particleBurst === "1") return;
      const now = performance.now();
      if (now - (cooldown.get(target) ?? 0) < 1500) return;
      cooldown.set(target, now);

      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      const glyphs: { x: number; y: number; width: number; height: number }[] = [];
      let node: Node | null;

      while ((node = walker.nextNode())) {
        const text = node.textContent ?? "";
        for (let i = 0; i < text.length; i++) {
          if (!text[i].trim()) continue;
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const rect = range.getBoundingClientRect();
          if (rect.width && rect.height) {
            glyphs.push({
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
              width: rect.width,
              height: rect.height,
            });
          }
        }
      }
      if (!glyphs.length) return;

      target.dataset.particleBurst = "1";
      const originalOpacity = target.style.opacity;
      target.style.transition = "opacity 180ms ease";
      target.style.opacity = "0";

      const layer = document.createElement("div");
      layer.className = "text-particle-layer";
      document.body.appendChild(layer);
      const color = getComputedStyle(target).color || "#d6b36a";
      const fragment = document.createDocumentFragment();

      glyphs.forEach((glyph) => {
        const count = Math.max(4, Math.min(9, Math.ceil(glyph.width / 3.5)));
        for (let i = 0; i < count; i++) {
          const dot = document.createElement("i");
          const size = 1.5 + Math.random() * 3.2;
          const angle = Math.random() * Math.PI * 2;
          const distance = 55 + Math.random() * 170;
          dot.className = "text-burst-dot";
          dot.style.left = `${glyph.x + (Math.random() - .5) * Math.max(glyph.width, 3)}px`;
          dot.style.top = `${glyph.y + (Math.random() - .5) * glyph.height}px`;
          dot.style.width = `${size}px`;
          dot.style.height = `${size}px`;
          dot.style.background = color;
          dot.style.boxShadow = `0 0 9px ${color}`;
          dot.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
          dot.style.setProperty("--dy", `${Math.sin(angle) * distance - 24}px`);
          dot.style.animationDelay = `${Math.random() * 520}ms`;
          fragment.appendChild(dot);
        }
      });
      layer.appendChild(fragment);

      window.setTimeout(() => layer.remove(), 2900);
      window.setTimeout(() => {
        target.style.opacity = originalOpacity;
        window.setTimeout(() => {
          target.style.transition = "";
          delete target.dataset.particleBurst;
        }, 250);
      }, 2200);
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(TEXT_SELECTOR);
      if (target && !target.contains(event.relatedTarget as Node | null)) burst(target);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(TEXT_SELECTOR);
      if (target) burst(target);
    };

    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.querySelectorAll(".text-particle-layer").forEach((node) => node.remove());
    };
  }, []);
}
