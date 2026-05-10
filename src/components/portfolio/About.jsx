import { motion } from "framer-motion";

// ✅ Apni photo public/profile.jpg (ya .png) mein rakh do
const PHOTO_URL = "/profile.jpg"; // ← sirf file name change karo agar alag extension hai

function StatCard({ value, label }) {
  return (
    <div className="card-corp p-5 text-center">
      <div className="font-serif text-3xl text-navy">{value}</div>
      <div className="text-[11px] uppercase tracking-widest text-navy-mute mt-1">
        {label}
      </div>
    </div>
  );
}

export default function About({ profile, projects }) {
  return (
    <section id="about" className="py-28 px-6 bg-paper relative">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-80">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold rounded-lg" />
            <div className="relative w-full h-full bg-navy rounded-lg overflow-hidden flex items-center justify-center">
              {/* ✅ HARDCODED: profile.photo_url ke bajaye direct local file */}
              <img
                src={PHOTO_URL}
                alt="Rishi Kumar"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // agar photo nahi mili to initials dikhao
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <span
                className="font-serif text-7xl text-gold hidden w-full h-full items-center justify-center"
              >
                RK
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-navy-deep/90 to-transparent">
                <p className="text-paper font-serif text-lg">Rishi Kumar</p>
                <p className="text-gold-light text-xs uppercase tracking-widest">
                  Engineer · Builder
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="eyebrow mb-4">About</p>
          <h2 className="font-serif text-4xl md:text-5xl text-navy mb-6 leading-tight">
            A focused engineer with a craftsman's eye.
          </h2>
          <p className="text-navy-mute leading-relaxed mb-5 text-[15px]">{profile.bio}</p>
          <p className="text-navy-mute leading-relaxed mb-8 text-[15px]">
            I value clean code, thoughtful design, and shipping real software. I enjoy
            collaborating with teams that care about quality and the people they build for.
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            <span className="px-4 py-1.5 text-xs uppercase tracking-widest rounded-full bg-navy text-paper">
              Year {profile.year} · BTech
            </span>
            <span className="px-4 py-1.5 text-xs uppercase tracking-widest rounded-full bg-gold text-navy-deep">
              CSE · AIML
            </span>
            <span className="px-4 py-1.5 text-xs uppercase tracking-widest rounded-full border border-navy text-navy">
              PIET, Vadodara
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard value={projects?.length ?? 0} label="Projects" />
            <StatCard value="5+" label="Languages" />
            <StatCard value={`${profile.year}/4`} label="Year" />
            <StatCard value="Full Stack" label="Focus" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}