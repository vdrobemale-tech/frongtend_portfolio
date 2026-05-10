import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiArrowDown, HiDownload, HiMail } from "react-icons/hi";

const ROLES = [
  "BTech CSE (AIML) Student",
  "Full Stack Web Developer",
  "Flutter App Builder",
  "Python & AI Enthusiast",
];

function useTyping(words, typeSpeed = 70, deleteSpeed = 40, pause = 1400) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx % words.length];
    let t;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIdx((i) => i + 1);
    } else {
      t = setTimeout(
        () => {
          setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, idx, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero({ profile }) {
  const typed = useTyping(ROLES);

  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden corp-bg pt-24"
    >
      <div className="absolute inset-0 corp-grid opacity-50" aria-hidden />
      <div className="absolute top-0 left-0 right-0 h-[420px] bg-gradient-to-b from-paper/0 via-ivory/40 to-ivory pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center w-full">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.p variants={item} className="eyebrow mb-6">
            Portfolio · 2026
          </motion.p>

          <motion.h1
            variants={item}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-navy leading-[1.05] mb-6"
          >
            Building reliable software with a{" "}
            <span className="gold-underline text-navy-deep">precise</span> mindset.
          </motion.h1>

          <motion.div variants={item} className="text-lg md:text-xl text-navy-mute mb-8 h-7 font-mono">
            {typed}
            <span className="inline-block w-[2px] h-5 bg-gold ml-1 align-middle animate-blink" />
          </motion.div>

          <motion.p variants={item} className="text-navy-mute max-w-xl leading-relaxed mb-10">
            I'm <strong className="text-navy">Rishi Kumar</strong>, a {profile?.year ? `Year ${profile.year}` : "BTech"} Computer
            Science (AIML) student at Parul Institute. I design, build and ship clean,
            production-grade web and mobile applications — with an eye for detail and a
            commitment to quality.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3 mb-8">
            <button
              onClick={() => scrollTo("projects")}
              className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold tracking-wide text-sm uppercase"
            >
              View Portfolio
            </button>

            {/* ✅ UPDATED: download attribute added — PDF public/resume.pdf se download hoga */}
            <a
              href="/resume.pdf"
              download="Rishi_Kumar_Resume.pdf"
              className="btn-navy-outline inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold tracking-wide text-sm uppercase"
            >
              <HiDownload /> Resume
            </a>

            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold tracking-wide text-sm uppercase text-navy hover:text-gold-deep"
            >
              <HiMail /> Hire Me
            </button>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-6 pt-6 border-t border-line">
            <div>
              <div className="font-serif text-2xl text-navy">5+</div>
              <div className="text-xs uppercase tracking-widest text-navy-mute">Projects</div>
            </div>
            <div>
              <div className="font-serif text-2xl text-navy">5+</div>
              <div className="text-xs uppercase tracking-widest text-navy-mute">Languages</div>
            </div>
            <div>
              <div className="font-serif text-2xl text-navy">{profile?.year || 2}/4</div>
              <div className="text-xs uppercase tracking-widest text-navy-mute">BTech Year</div>
            </div>
            <div>
              <div className="font-serif text-2xl text-navy">Open</div>
              <div className="text-xs uppercase tracking-widest text-navy-mute">to Internships/Jobs</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right portrait card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 hidden lg:block"
        >
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold rounded-2xl" />
            <div className="relative card-corp p-8 rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-navy text-gold font-serif text-2xl font-bold flex items-center justify-center">
                  RK
                </div>
                <div>
                  <p className="font-serif text-xl text-navy">Rishi Kumar</p>
                  <p className="text-xs uppercase tracking-widest text-navy-mute">
                    Software Engineer
                  </p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-line pb-2">
                  <span className="text-navy-mute uppercase tracking-wider text-xs">Status</span>
                  <span className="text-navy font-medium">Available · Internships</span>
                </div>
                <div className="flex justify-between border-b border-line pb-2">
                  <span className="text-navy-mute uppercase tracking-wider text-xs">Location</span>
                  <span className="text-navy font-medium">Vadodara, India</span>
                </div>
                <div className="flex justify-between border-b border-line pb-2">
                  <span className="text-navy-mute uppercase tracking-wider text-xs">Focus</span>
                  <span className="text-navy font-medium">Full Stack · AI/ML</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-mute uppercase tracking-wider text-xs">Stack</span>
                  <span className="text-navy font-medium">React · Python · Flutter</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-line flex items-center gap-2 text-xs text-navy-mute">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Currently open to opportunities
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-navy text-2xl animate-bounceArrow"
        aria-label="Scroll down"
      >
        <HiArrowDown />
      </button>
    </section>
  );
}