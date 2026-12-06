import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { profile, heroChips } from "../../data/siteData";

// Posisi tiap kartu (urutan sama dengan heroChips)
const POSITIONS = ["right-[8%] top-[22%]", "right-[24%] top-[46%]", "right-[5%] top-[66%]"];
const RANGE = [0, 900];

// Satu urutan animasi saat halaman dibuka (teks muncul bergantian)
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

function Chip({ chip, index, className, scrollY, reduce }) {
  // wrapper = parallax saat scroll (speed besar = naik lebih cepat)
  const y = useTransform(scrollY, RANGE, [0, reduce ? 0 : -chip.speed * RANGE[1]]);
  return (
    <motion.div style={{ y }} className={`absolute hidden md:block ${className}`}>
      {/* inner = mengambang pelan (CSS) */}
      <div
        className="animate-float rounded-2xl border border-line bg-card px-5 py-4 shadow-lg shadow-brand/15"
        style={{ animationDelay: `${index * 0.8}s` }}
      >
        <p className="text-sm text-ink/60">{chip.label}</p>
        <p className="font-display text-2xl font-extrabold text-brand">{chip.value}</p>
        <p className="text-sm text-ink/60">{chip.note}</p>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const move = (to) => useTransform(scrollY, RANGE, [0, reduce ? 0 : to]);

  const yGrid = move(120); // paling belakang, gerak lambat ke bawah
  const yGlow = move(260);
  const yRing = move(-170);
  const yDot = move(-320); // paling depan, gerak cepat ke atas
  const yText = move(-90);
  const textOpacity = useTransform(scrollY, [0, 650], [1, 0.1]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-clip bg-gradient-to-b from-sky to-paper">
      {/* layer 1: grid tipis */}
      <motion.div
        aria-hidden
        style={{
          y: yGrid,
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 70% 40%, black 10%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 10%, transparent 70%)",
        }}
        className="absolute inset-x-0 -top-40 bottom-0"
      />
      {/* layer 2: lingkaran biru besar (tanpa blur supaya ringan) */}
      <motion.div
        aria-hidden
        style={{ y: yGlow, background: "radial-gradient(circle at 35% 35%, rgb(29 95 224 / 0.35), rgb(29 95 224 / 0.05) 70%)" }}
        className="absolute -right-44 top-6 h-[36rem] w-[36rem] rounded-full"
      />
      {/* layer 3: cincin dan titik */}
      <motion.div aria-hidden style={{ y: yRing }} className="absolute right-[38%] top-[58%] h-48 w-48 rounded-full border-2 border-brand/30" />
      <motion.div aria-hidden style={{ y: yDot }} className="absolute right-[14%] top-[40%] hidden h-6 w-6 rounded-full bg-brand md:block" />

      {/* layer 4: kartu data melayang */}
      {heroChips.map((chip, i) => (
        <Chip key={chip.label} chip={chip} index={i} className={POSITIONS[i]} scrollY={scrollY} reduce={reduce} />
      ))}

      {/* layer 5: teks */}
      <motion.div style={{ y: yText, opacity: textOpacity }} className="relative mx-auto w-full max-w-6xl px-6 pt-16">
        <motion.div variants={container} initial={reduce ? false : "hidden"} animate="show">
          <motion.p variants={item} className="font-medium text-brand">
            {profile.role}
          </motion.p>
          <motion.h1 variants={item} className="mt-3 max-w-2xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">
            {profile.tagline}
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30"
            >
              Lihat project
            </a>
            <a
              href={profile.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-brand"
            >
              <Download size={18} />
              Unduh CV
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
