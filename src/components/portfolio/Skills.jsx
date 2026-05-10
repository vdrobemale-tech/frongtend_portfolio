import { motion } from "framer-motion";

const CATEGORIES = [
  { label: "Languages", items: ["Python", "C", "C++", "Java", "Dart"] },
  { label: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"] },
  { label: "Backend", items: ["FastAPI", "Flask", "REST APIs", "Node.js basics"] },
  { label: "Mobile", items: ["Flutter"] },
  { label: "Database", items: ["MongoDB", "SQL basics"] },
  { label: "Tools & Others", items: ["Git", "GitHub", "VS Code", "Postman", "Figma basics"] },
];

const chipVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 22 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow mb-4">Capabilities</p>
        <h2 className="font-serif text-4xl md:text-5xl text-navy mb-3">
          Skills &amp; Technologies
        </h2>
        <p className="text-navy-mute max-w-2xl mb-14">
          A modern toolkit for building elegant, performant products end-to-end.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {CATEGORIES.map((cat) => (
            <div key={cat.label} className="card-corp p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-serif text-xl text-navy">{cat.label}</h3>
                <span className="h-px flex-1 bg-line ml-4" />
                <span className="text-xs text-gold-deep font-mono ml-4">
                  {String(cat.items.length).padStart(2, "0")}
                </span>
              </div>
              <motion.div
                className="flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ staggerChildren: 0.04 }}
              >
                {cat.items.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={chipVariants}
                    className="px-3 py-1.5 bg-ivory border border-line rounded-md text-sm text-navy hover:border-gold hover:text-gold-deep cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
