import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail, CalendarCheck, Zap } from "lucide-react";
import profile from "../assets/my-photo-bl01.jpeg";

const roles = [
  "Frontend Developer",
  "React Developer",
  "UI/UX Enthusiast",
  "Creative Coder",
];

export default function Hero({ scrollToSection }) {
  const goTo = (id) => {
    if (typeof scrollToSection === "function") {
      scrollToSection(id);
    } else {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const sectionRef = useRef(null);

  // Typing animation
  useEffect(() => {
    const current = roles[roleIndex];
    let t;
    if (!isDeleting) {
      if (charIndex < current.length) {
        t = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, 80);
      } else {
        t = setTimeout(() => setIsDeleting(true), 2200);
      }
    } else {
      if (charIndex > 0) {
        t = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, 45);
      } else {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }
    return () => clearTimeout(t);
  }, [charIndex, isDeleting, roleIndex]);

  // Mouse parallax
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const orb1X = useTransform(springX, [0, 1], [-30, 30]);
  const orb1Y = useTransform(springY, [0, 1], [-20, 20]);
  const orb2X = useTransform(springX, [0, 1], [20, -20]);
  const orb2Y = useTransform(springY, [0, 1], [15, -15]);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{ background: "#07060f", paddingTop: "80px" }}
    >
      {/* ══════════ BACKGROUND LAYERS ══════════ */}

      {/* Fine dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139,92,246,0.18) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          zIndex: 0,
        }}
      />

      {/* Global dark vignette over dots */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(7,6,15,0.85) 100%)",
          zIndex: 1,
        }}
      />

      {/* Parallax orb 1 — deep purple left */}
      <motion.div
        style={{
          x: orb1X,
          y: orb1Y,
          position: "absolute",
          zIndex: 1,
          top: "0%",
          left: "-5%",
          width: "60vw",
          height: "80vh",
          background:
            "radial-gradient(ellipse at 30% 40%, rgba(109,40,217,0.28) 0%, rgba(76,29,149,0.12) 40%, transparent 50%)",
          filter: "blur(60px)",
          borderRadius: "50%",
        }}
      />

      {/* Parallax orb 2 — cyan right */}
      <motion.div
        style={{
          x: orb2X,
          y: orb2Y,
          position: "absolute",
          zIndex: 1,
          bottom: "10%",
          right: "-5%",
          width: "50vw",
          height: "70vh",
          background:
            "radial-gradient(ellipse at 70% 60%, rgba(6,182,212,0.14) 0%, transparent 65%)",
          filter: "blur(80px)",
          borderRadius: "50%",
        }}
      />

      {/* Soft neon line — horizontal */}
      <div
        className="absolute"
        style={{
          top: "48%",
          left: "0",
          right: "0",
          height: "1px",
          background:
            "linear-gradient(to right, transparent, rgba(139,92,246,0.15) 30%, rgba(139,92,246,0.15) 70%, transparent 50%)",
          zIndex: 1,
        }}
      />

      {/* ══════════ PORTRAIT — right half, full height ══════════ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute top-0 right-0 h-full"
        style={{ width: "58%", zIndex: 2, pointerEvents: "none" }}
      >
        {/* The image */}
        <img
          src={profile}
          alt="Ujjval Yadav"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            display: "block",
            // CSS mix-blend for soft integration
            mixBlendMode: "luminosity",
            filter: "contrast(1.05) brightness(0.88)",
          }}
          onError={(e) => {
            e.target.parentElement.style.background =
              "linear-gradient(135deg,rgba(109,40,217,0.2),rgba(6,182,212,0.1))";
            e.target.style.display = "none";
          }}
        />

        {/* ── Feathered masking overlays — NO hard edges ── */}

        {/* Left feather — text side bleeds in */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #07060f 0%, rgba(7,6,15,0.85) 18%, rgba(7,6,15,0.4) 35%, transparent 40%)",
          }}
        />

        {/* Top feather */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,6,15,0.7) 0%, transparent 20%)",
          }}
        />

        {/* Bottom feather — blends into next section */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #07060f 0%, rgba(7,6,15,0.7) 20%, transparent 35%)",
          }}
        />

        {/* Right feather */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to left, rgba(7,6,15,0.5) 0%, transparent 35%)",
          }}
        />

        {/* Cinematic purple glow AROUND the figure */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 90% at 70% 40%, rgba(109,40,217,0.22) 0%, rgba(139,92,246,0.08) 40%, transparent 75%)",
            mixBlendMode: "screen",
          }}
        />

        {/* Color grade — deep purple tint */}
        <div
          className="absolute inset-0"
          style={{
            background: "rgba(90,60,120,0.18)",
            mixBlendMode: "multiply",
          }}
        />
      </motion.div>

      {/* ══════════ LEFT CONTENT ══════════ */}
      <div
        className="relative w-full max-w-6xl mx-auto px-6 lg:px-12"
        style={{ zIndex: 4 }}
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-190"
        >
          {/* ── Avatar stack + shipped count ── */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-4 mb-8"
          >
            <div className="flex -space-x-2.5">
              {[
                { bg: "linear-gradient(135deg,#7c3aed,#5b21b6)", letter: "R" },
                { bg: "linear-gradient(135deg,#a855f7,#7c3aed)", letter: "J" },
                { bg: "linear-gradient(135deg,#06b6d4,#0891b2)", letter: "S" },
              ].map((a, i) => (
                <div
                  key={i}
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    background: a.bg,
                    border: "2px solid #07060f",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.9)",
                    fontFamily: "Syne, sans-serif",
                    zIndex: 3 - i,
                    flexShrink: 0,
                  }}
                >
                  {a.letter}
                </div>
              ))}
            </div>

            <div>
              <div
                style={{
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "1.2rem",
                  fontFamily: "Syne, sans-serif",
                  lineHeight: 1,
                }}
              >
                4+
              </div>

              <div
                style={{
                  color: "rgba(255,255,255,0.38)",
                  fontSize: "11px",
                  marginTop: "3px",
                  letterSpacing: "0.06em",
                }}
              >
                Projects Shipped
              </div>
            </div>
          </motion.div>

          {/* ── IT'S ME ── */}
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
              color: "rgba(255,255,255,0.38)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            It's Me
          </motion.p>

          {/* ───────────── FIXED GIANT NAME ───────────── */}
          <motion.h1
            variants={fadeUp}
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(4rem, 8vw, 7rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.015em",
              marginBottom: "24px",
              position: "relative",
              zIndex: 20,
              maxWidth: "760px",
              overflow: "visible",
            }}
          >
            {/* UJJVAL */}
            <span
              style={{
                display: "block",
                color: "#ffffff",
                textShadow: `
            0 0 10px rgba(255,255,255,0.08),
            0 0 25px rgba(139,92,246,0.12)
          `,
                position: "relative",
                zIndex: 20,
              }}
            >
              UJJVAL
            </span>

            {/* YADAV */}
            <span
              style={{
                display: "block",
                background:
                  "linear-gradient(135deg, #7c3aed 0%, #a855f7 45%, #818cf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",

                filter: `
            drop-shadow(0 0 12px rgba(139,92,246,0.45))
            drop-shadow(0 0 30px rgba(139,92,246,0.28))
          `,

                position: "relative",
                zIndex: 20,

                paddingRight: "20px",
              }}
            >
              YADAV
            </span>
          </motion.h1>

          {/* ── Typing role ── */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-3 mb-7"
            style={{ minHeight: "28px" }}
          >
            <span
              style={{
                width: "28px",
                height: "2px",
                background: "linear-gradient(to right, #7c3aed, #a855f7)",
                borderRadius: "1px",
                flexShrink: 0,
              }}
            />

            <span
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                color: "#a855f7",
                fontSize: "1.05rem",
              }}
            >
              {displayText}
            </span>

            <span
              className="typing-cursor inline-block rounded-full"
              style={{
                width: "2px",
                height: "18px",
                background: "#a855f7",
                flexShrink: 0,
              }}
            />
          </motion.div>

          {/* ── Description ── */}
          <motion.p
            variants={fadeUp}
            style={{
              fontSize: "clamp(0.88rem, 1.4vw, 0.98rem)",
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.85,
              maxWidth: "460px",
              marginBottom: "40px",
            }}
          >
            I craft high-performance, pixel-perfect web experiences at the
            intersection of clean code and thoughtful design. Every interface I
            build is crafted to feel alive and purposeful.
          </motion.p>
        </motion.div>
      </div>

      {/* ── Schedule a Call — bottom-right floating pill ── */}
      <motion.button
        onClick={() => goTo("contact")}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        whileHover={{
          scale: 1.07,
          y: -4,
          boxShadow:
            "0 0 40px rgba(109,40,217,0.7), 0 12px 40px rgba(109,40,217,0.4)",
        }}
        whileTap={{ scale: 0.96 }}
        className="absolute flex items-center gap-2.5 font-bold text-white text-sm rounded-full px-6 py-3.5"
        style={{
          bottom: "52px",
          right: "44px",
          background: "linear-gradient(135deg, #6d28d9, #7c3aed, #a855f7)",
          boxShadow:
            "0 0 24px rgba(109,40,217,0.55), 0 8px 30px rgba(109,40,217,0.3)",
          zIndex: 6,
          backdropFilter: "blur(10px)",
          letterSpacing: "0.03em",
        }}
      >
        <CalendarCheck size={16} />
        Schedule a Call
      </motion.button>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        style={{ zIndex: 6 }}
        onClick={() => goTo("about")}
      >
        <span
          style={{
            fontSize: "9px",
            color: "rgba(255,255,255,0.22)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: "1px solid rgba(139,92,246,0.35)" }}
        >
          <div
            className="w-1 h-2 rounded-full"
            style={{ background: "rgba(168,85,247,0.7)" }}
          />
        </motion.div>
      </motion.div>

      {/* Keyframes */}
      <style>{`
        @keyframes heroShimmer {
          0%   { transform: translateX(-120%); }
          100% { transform: translateX(220%); }
        }
      `}</style>
    </section>
  );
}
