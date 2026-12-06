import { motion, useScroll } from "framer-motion";
import { navLinks, profile } from "../../data/siteData";
import useScrollSpy from "../../hooks/useScrollSpy";
import { cn } from "../../utils/helpers";

// "top" = hero, supaya menu tidak menyala saat masih di paling atas
const ids = ["top", ...navLinks.map((l) => l.id)];

export default function Navbar() {
  const active = useScrollSpy(ids);
  const { scrollYProgress } = useScroll();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-lg font-extrabold">
          {profile.shortName}
        </a>
        <ul className="flex gap-4 overflow-x-auto overflow-y-hidden text-xs font-medium sm:gap-7 sm:text-sm">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={cn(
                  "inline-block whitespace-nowrap border-b-2 pb-1 transition-colors",
                  active === l.id
                    ? "border-brand text-brand"
                    : "border-transparent text-ink/70 hover:text-ink",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* garis progres scroll */}
      <motion.div
        className="h-0.5 origin-left bg-brand"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
