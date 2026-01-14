import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  tech?: string[];
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur"
    >
      <h3 className="text-xl font-bold mb-2">
        {project.title}
      </h3>

      <p className="text-muted-foreground mb-4">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2">
        {(project.tech ?? []).map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 text-sm rounded-full bg-primary/20 text-primary"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
