import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { contact } from "../../data/siteData";

export default function Contact() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const yRings = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 120, 0]);

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-brand py-28 text-white">
      <motion.div aria-hidden style={{ y: yRings }} className="pointer-events-none absolute -right-32 -top-10">
        <div className="h-[28rem] w-[28rem] rounded-full border border-white/20" />
        <div className="absolute inset-12 rounded-full border border-white/20" />
        <div className="absolute inset-24 rounded-full border border-white/20" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6">
        <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {contact.headline}
        </h2>
        <a
          href={`mailto:${contact.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-brand transition-colors hover:bg-sky"
        >
          <Mail size={18} />
          {contact.email}
        </a>
        <div className="mt-6 flex gap-6 font-medium">
          <a href={contact.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-sky">
            GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-sky">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
