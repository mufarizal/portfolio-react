import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/helpers";

// Pembungkus semua section:
// - judul menempel (sticky) di kiri, isi di kanan
// - dua bentuk dekoratif bergerak berlawanan arah saat scroll (parallax)
export default function Section({ id, title, intro, tinted = false, children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBig = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 160, reduce ? 0 : -160]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -120, reduce ? 0 : 120]);

  return (
    // overflow-clip (bukan hidden) supaya sticky tetap jalan
    <section id={id} ref={ref} className={cn("relative overflow-clip py-24", tinted ? "bg-mist" : "bg-paper")}>
      <motion.div
        aria-hidden
        style={{ y: yBig }}
        className="pointer-events-none absolute -right-28 top-32 h-96 w-96 rounded-full bg-gradient-to-br from-brand/20 to-brand/5"
      />
      <motion.div
        aria-hidden
        style={{ y: ySmall }}
        className="pointer-events-none absolute -left-12 bottom-24 h-44 w-44 rounded-full border-2 border-brand/30"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_2.2fr]">
        <div className="self-start md:sticky md:top-28">
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
          {intro && <p className="mt-3 max-w-xs text-ink/70">{intro}</p>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
