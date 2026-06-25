import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { FadeIn } from "@/components/FadeIn";

const INSTAGRAM_URL = "https://instagram.com/_akishia_";
const INSTAGRAM_HANDLE = "@_akishia_";
const LETTERS = ["A", "K", "I", "S", "H", "I", "A"];
const SPREADS = [-520, -320, -160, 0, 160, 320, 520];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // — Cursor glow via CSS custom properties (most performant)
  useEffect(() => {
    const move = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // — Scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Hero fade-out on scroll
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 70]);

  // Letter spread: 0 → 0.22 of page scroll
  const spread = useTransform(scrollYProgress, [0, 0.22], [0, 1]);
  const spreadOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 0.4, 0]);

  // Pre-create letter x transforms (hooks must be at top level)
  const l0x = useTransform(spread, [0, 1], [0, SPREADS[0]]);
  const l1x = useTransform(spread, [0, 1], [0, SPREADS[1]]);
  const l2x = useTransform(spread, [0, 1], [0, SPREADS[2]]);
  const l3x = useTransform(spread, [0, 1], [0, SPREADS[3]]);
  const l4x = useTransform(spread, [0, 1], [0, SPREADS[4]]);
  const l5x = useTransform(spread, [0, 1], [0, SPREADS[5]]);
  const l6x = useTransform(spread, [0, 1], [0, SPREADS[6]]);
  const letterXValues = [l0x, l1x, l2x, l3x, l4x, l5x, l6x];

  // Monogram subtle vertical on scroll
  const monoY = useTransform(scrollYProgress, [0, 0.22], [0, -40]);

  // — 3D bottle tilt
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 100, damping: 28 });
  const springTiltY = useSpring(tiltY, { stiffness: 100, damping: 28 });

  const handleBottleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    tiltY.set(((e.clientX - cx) / (rect.width / 2)) * 16);
    tiltX.set(-((e.clientY - cy) / (rect.height / 2)) * 10);
  };
  const handleBottleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div ref={containerRef} className="w-full bg-background min-h-[100dvh] flex flex-col">

      {/* ── Cursor layers ────────────────────────────── */}
      <div className="cursor-vignette" />
      <div className="cursor-glow" />

      {/* ── Navigation ──────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="fixed top-0 left-0 w-full px-8 py-6 md:px-14 md:py-8 flex justify-between items-center z-50 bg-background/85 backdrop-blur-md border-b border-border/30"
      >
        <img
          src="/akishia-wordmark.png"
          alt="AKISHIA"
          className="w-28 md:w-36 h-auto object-contain"
          style={{ filter: "invert(1) sepia(1) saturate(0.2) brightness(0.4)" }}
        />
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="text-xs tracking-widest uppercase text-muted-foreground hover:opacity-50 transition-opacity duration-500 font-sans"
        >
          {INSTAGRAM_HANDLE}
        </a>
      </motion.nav>

      {/* ── Hero — flying letters ────────────────────── */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 flex flex-col items-center gap-5"
        >
          {/* Monogram */}
          <motion.div style={{ y: monoY }}>
            <FadeIn duration={2} delay={0.1} yOffset={24}>
              <img
                src="/akishia-monogram.png"
                alt="AKISHIA monogram"
                className="w-14 md:w-20 h-auto object-contain mx-auto"
                style={{ filter: "invert(1) sepia(1) saturate(0.2) brightness(0.32)" }}
              />
            </FadeIn>
          </motion.div>

          {/* AKISHIA — each letter spread on scroll */}
          <div className="flex items-center justify-center select-none overflow-visible">
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                style={{ x: letterXValues[i], opacity: spreadOpacity }}
                className="font-serif text-6xl md:text-8xl lg:text-[9rem] tracking-[0.12em] leading-none text-foreground inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ scaleY: [1, 1.8, 1], opacity: [0.3, 0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="w-px h-10 bg-foreground/30 origin-top mx-auto"
          />
        </motion.div>
      </section>

      {/* ── Bottle + Coming Soon — side layout ──────── */}
      <section className="relative min-h-[100dvh] flex items-center px-8 md:px-14 lg:px-24 py-24 overflow-hidden">

        {/* Left — copy */}
        <div className="flex-1 flex flex-col justify-center max-w-md z-10">
          <FadeIn yOffset={40} duration={1.6}>
            <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8">
              First Collection
            </p>
          </FadeIn>
          <FadeIn yOffset={40} duration={1.6} delay={0.15}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.15] text-foreground mb-8">
              Something is<br />being crafted.
            </h2>
          </FadeIn>
          <FadeIn yOffset={30} duration={1.4} delay={0.3}>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed font-light max-w-xs mb-12">
              Our first collection is under development. When it arrives, it will speak for itself.
            </p>
          </FadeIn>

          {/* Divider */}
          <FadeIn yOffset={20} duration={1.2} delay={0.4}>
            <div className="w-8 h-px bg-border mb-12" />
          </FadeIn>

          {/* Instagram CTA */}
          <FadeIn yOffset={20} duration={1.2} delay={0.5}>
            <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-5">
              Stay close
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-4 border border-foreground/25 px-7 py-3.5 font-sans text-xs uppercase tracking-widest text-foreground hover:bg-foreground hover:text-background transition-all duration-500 group"
            >
              <span>Follow on Instagram</span>
              <span className="text-muted-foreground group-hover:text-background/60 transition-colors duration-500">
                {INSTAGRAM_HANDLE}
              </span>
            </a>
          </FadeIn>
        </div>

        {/* Right — Collage */}
        <div className="hidden md:flex flex-1 items-center justify-end pl-8 lg:pl-16">
          <FadeIn yOffset={50} duration={2} delay={0.15} className="w-full max-w-md">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "repeat(4, 10rem)",
                gap: "3px",
              }}
              className="overflow-hidden"
            >
              {/* img1 — tall left (rows 1–2) */}
              <img
                src="/collage-1.jpeg"
                alt=""
                className="w-full h-full object-cover"
                style={{ gridArea: "1 / 1 / 3 / 2" }}
              />
              {/* img2 — short top-right */}
              <img
                src="/collage-2.jpeg"
                alt=""
                className="w-full h-full object-cover"
                style={{ gridArea: "1 / 2 / 2 / 3" }}
              />
              {/* img3 — short mid-right */}
              <img
                src="/collage-3.jpeg"
                alt=""
                className="w-full h-full object-cover"
                style={{ gridArea: "2 / 2 / 3 / 3" }}
              />
              {/* img4 — short bottom-left */}
              <img
                src="/collage-4.jpeg"
                alt=""
                className="w-full h-full object-cover"
                style={{ gridArea: "3 / 1 / 4 / 2" }}
              />
              {/* img5 — tall right (rows 3–4) */}
              <img
                src="/collage-5.jpeg"
                alt=""
                className="w-full h-full object-cover"
                style={{ gridArea: "3 / 2 / 5 / 3" }}
              />
              {/* img6 — short bottom-left */}
              <img
                src="/collage-6.jpeg"
                alt=""
                className="w-full h-full object-cover"
                style={{ gridArea: "4 / 1 / 5 / 2" }}
              />
            </div>
          </FadeIn>
        </div>

        {/* Mobile collage — 2×3 simple grid */}
        <div className="md:hidden w-full mt-16">
          <div className="grid grid-cols-3 gap-0.5 overflow-hidden">
            {[1,2,3,4,5,6].map(n => (
              <img
                key={n}
                src={`/collage-${n}.jpeg`}
                alt=""
                className="w-full aspect-[3/4] object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="border-t border-border/40 px-8 py-8 md:px-14 flex flex-col md:flex-row justify-between items-center gap-4">
        <img
          src="/akishia-wordmark.png"
          alt="AKISHIA"
          className="w-20 h-auto object-contain"
          style={{ filter: "invert(1) sepia(1) saturate(0.2) brightness(0.5)" }}
        />
        <p className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground">
          &copy; {new Date().getFullYear()} AKISHIA. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
