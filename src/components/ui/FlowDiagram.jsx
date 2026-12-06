import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

// Garis biru "tergambar" mengikuti scroll saat diagram masuk layar.
export default function FlowDiagram({ steps }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.55"],
  });
  const inset = `${50 / steps.length}%`;

  return (
    <div ref={ref} className="relative my-6" aria-label={`Alur data: ${steps.join(", ")}`}>
      <div className="absolute top-3 h-0.5 bg-line" style={{ left: inset, right: inset }} />
      <motion.div
        className="absolute top-3 h-0.5 origin-left bg-brand"
        style={{ left: inset, right: inset, scaleX: scrollYProgress }}
      />
      <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        {steps.map((step) => (
          <li key={step} className="flex flex-col items-center gap-2 text-center">
            <span className="h-6 w-6 rounded-full border-[3px] border-brand bg-card" />
            <span className="text-xs font-medium sm:text-sm">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
