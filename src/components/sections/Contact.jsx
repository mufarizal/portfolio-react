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
    <section id="contact" ref={ref} className="relative overflow-clip bg-paper py-24">
      {/* cincin dekoratif (parallax), warna biru tipis */}
      <motion.div aria-hidden style={{ y: yRings }} className="pointer-events-none absolute -right-32 -top-24">
        <div className="h-[28rem] w-[28rem] rounded-full border border-brand/25" />
        <div className="absolute inset-12 rounded-full border border-brand/25" />
        <div className="absolute inset-24 rounded-full border border-brand/25" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30"
        >
          <Mail size={18} />
          {contact.email}
        </a>
        <div className="mt-6 flex gap-6 font-medium text-brand">
          <a href={contact.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand-dark">
            GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand-dark">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
