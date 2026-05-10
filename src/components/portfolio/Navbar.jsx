import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-line shadow-[0_2px_20px_-12px_rgba(11,31,58,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => handleClick("home")}
          className="flex items-center gap-2 group"
        >
          <span className="w-8 h-8 rounded-md bg-navy text-gold font-serif font-bold flex items-center justify-center group-hover:bg-navy-deep transition">
            R
          </span>
          <span className="font-serif text-navy text-lg tracking-wide">
            Rishi Kumar<span className="text-gold">.</span>
          </span>
        </button>

        <nav className="hidden md:flex gap-8">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => handleClick(l.id)}
              className={`relative text-sm tracking-wide font-medium uppercase ${
                active === l.id ? "text-navy" : "text-navy-mute hover:text-navy"
              }`}
            >
              {l.label}
              <span
                className={`absolute left-0 -bottom-1 h-0.5 bg-gold transition-all ${
                  active === l.id ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </nav>

        <button
          className="md:hidden text-navy text-2xl"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-paper border-t border-line"
          >
            <div className="flex flex-col px-6 py-4 gap-3">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => handleClick(l.id)}
                  className={`text-left py-2 uppercase tracking-wide text-sm ${
                    active === l.id ? "text-gold-deep" : "text-navy"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
