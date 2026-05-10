import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { HiPlus } from "react-icons/hi";
import ProjectCard from "./ProjectCard.jsx";
import LoadingSkeleton from "../shared/LoadingSkeleton.jsx";

const FILTERS = ["All", "Website", "App"];

export default function Projects({ projects, loading }) {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    const visible = (projects || []).filter((p) => p.visible !== false);
    if (filter === "All") return visible;
    return visible.filter((p) => (p.type || "").toLowerCase() === filter.toLowerCase());
  }, [projects, filter]);

  return (
    <section id="projects" className="py-28 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow mb-4">Selected Work</p>
        <h2 className="font-serif text-4xl md:text-5xl text-navy mb-3">
          Featured Projects
        </h2>
        <p className="text-navy-mute mb-10 max-w-2xl">
          A selection of products and prototypes I've designed and engineered.
        </p>

        <div className="flex gap-2 mb-10 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest font-medium transition ${
                filter === f
                  ? "bg-navy text-paper"
                  : "bg-paper border border-line text-navy-mute hover:border-gold hover:text-gold-deep"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <LoadingSkeleton key={i} className="h-44" rounded="rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="border-2 border-dashed border-line rounded-xl p-12 text-center bg-paper">
            <HiPlus className="text-4xl text-navy-mute mx-auto mb-3" />
            <p className="text-navy-mute">
              No projects yet. Add them from the admin panel.
            </p>
          </div>
        ) : (
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {filtered.map((p) => (
              <motion.div
                key={p.id || p.name}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
