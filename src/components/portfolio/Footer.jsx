import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer({ profile }) {
  return (
    <footer className="bg-navy-deep text-paper py-14 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-9 h-9 rounded-md bg-gold text-navy-deep font-serif font-bold flex items-center justify-center">
              R
            </span>
            <span className="font-serif text-xl">
              Rishi Kumar<span className="text-gold">.</span>
            </span>
          </div>
          <p className="text-paper/70 text-sm leading-relaxed">
            BTech CSE · AIML student building reliable, well-crafted software
            at Parul Institute, Vadodara.
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-widest text-gold mb-3">Connect</p>
          <div className="flex gap-4 text-xl">
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-gold">
              <FaGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-gold">
              <FaLinkedin />
            </a>
            <a href={`mailto:${profile.email}`} className="text-paper/80 hover:text-gold">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="md:text-right">
          <p className="text-[10px] uppercase tracking-widest text-gold mb-3">Status</p>
          <p className="text-paper/80 text-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-2 align-middle" />
            Available for opportunities
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-paper/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-paper/60">
        <p>© {new Date().getFullYear()} Rishi Kumar. All rights reserved.</p>
        <p>Crafted with React · Tailwind · Framer Motion</p>
      </div>
    </footer>
  );
}
