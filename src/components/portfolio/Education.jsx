import { motion } from "framer-motion";

function ProgressBar({ value }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-navy-mute mb-1 uppercase tracking-widest">
        <span>Progress</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-line overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold-deep to-gold-light"
          style={{ width: `${pct}%`, transition: "width 0.6s ease" }}
        />
      </div>
    </div>
  );
}

export default function Education({ education, profile }) {
  const sorted = [...(education || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <section id="education" className="py-28 px-6 bg-paper">
      <div className="max-w-5xl mx-auto">
        <p className="eyebrow mb-4">Education</p>
        <h2 className="font-serif text-4xl md:text-5xl text-navy mb-3">Academic Journey</h2>
        <p className="text-navy-mute mb-14 max-w-2xl">
          A continuous path of learning, curiosity, and disciplined practice.
        </p>

        <div className="relative pl-10">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-gold via-line to-transparent" />

          <div className="space-y-8">
            {sorted.map((entry, i) => {
              const isProgress = entry.status === "In Progress";
              const isBTech = /btech/i.test(entry.degree || "");
              return (
                <motion.div
                  key={entry.id || i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative"
                >
                  <span
                    className={`absolute -left-[34px] top-3 w-4 h-4 rounded-full border-2 ${
                      isProgress
                        ? "bg-gold border-gold-deep"
                        : "bg-paper border-navy-mute"
                    }`}
                  />
                  <div className="card-corp p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-serif text-xl text-navy">{entry.institution}</h3>
                      <span className="text-xs text-navy-mute font-mono px-3 py-1 rounded-full bg-ivory border border-line">
                        {entry.start_year}
                        {entry.end_year ? ` – ${entry.end_year}` : " – Present"}
                      </span>
                    </div>
                    <p className="text-gold-deep text-sm mt-1 uppercase tracking-widest font-medium">
                      {entry.degree}
                    </p>
                    <p className="text-navy-mute text-sm mt-2">{entry.grade}</p>

                    <div className="mt-4">
                      {isProgress ? (
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-emerald-50 text-emerald-700 uppercase tracking-widest">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          In Progress
                        </span>
                      ) : (
                        <span className="inline-block px-3 py-1 rounded-full text-xs bg-ivory border border-line text-navy-mute uppercase tracking-widest">
                          Completed
                        </span>
                      )}
                    </div>

                    {isBTech && (
                      <>
                        <p className="mt-4 text-xs text-navy uppercase tracking-widest">
                          Year {profile.year} of 4
                        </p>
                        <ProgressBar value={(profile.year / 4) * 100} />
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
