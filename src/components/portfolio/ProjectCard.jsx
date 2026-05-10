import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  const isWebsite = (project.type || "").toLowerCase() === "website";
  const tags = Array.isArray(project.tech_stack) ? project.tech_stack : [];

  return (
    <motion.article whileHover={{ y: -4 }} className="card-corp overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-gold-deep via-gold to-gold-light" />
      <div className="p-7">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-serif text-2xl text-navy leading-snug">{project.name}</h3>
          <span
            className={`text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-medium ${
              isWebsite ? "bg-navy text-paper" : "bg-gold text-navy-deep"
            }`}
          >
            {project.type || "Project"}
          </span>
        </div>

        <p className="text-navy-mute text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-md bg-ivory border border-line text-navy"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {(project.github_url || project.live_url) && (
          <div className="flex gap-3 mt-6 pt-5 border-t border-line">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border border-navy text-navy rounded-md hover:bg-navy hover:text-paper"
              >
                <FaGithub /> Code
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="btn-gold flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest rounded-md font-medium"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
