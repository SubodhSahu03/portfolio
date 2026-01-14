import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-[400px] w-full perspective-1000"
    >
      <div className="relative w-full h-full transition-all duration-500 transform-style-3d group-hover:rotate-y-12">
        {/* Card Content */}
        <div className="absolute inset-0 bg-card/80 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-xl transition-shadow duration-300 group-hover:shadow-primary/20 group-hover:shadow-2xl">
          {/* Image */}
          <div className="h-48 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-60" />
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          
          {/* Text Content */}
          <div className="p-6 flex flex-col flex-grow relative z-20">
            <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-grow">
              {project.description}
            </p>
            
            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.slice(0, 3).map((tech, i) => (
                <span 
                  key={i} 
                  className="px-2 py-1 text-xs font-mono rounded bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 3 && (
                <span className="px-2 py-1 text-xs font-mono rounded bg-secondary text-muted-foreground">
                  +{project.techStack.length - 3}
                </span>
              )}
            </div>

            {/* Links */}
            <div className="flex items-center gap-4 mt-auto">
              {project.githubUrl && (
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 rounded-full bg-secondary hover:bg-white hover:text-black transition-colors"
                  title="View Source"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {project.projectUrl && (
                <a 
                  href={project.projectUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-transform hover:-translate-y-1 active:translate-y-0"
                >
                  Visit Project <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
