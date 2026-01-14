import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="min-h-screen py-24 bg-background">
      <div className="container mx-auto px-6">

        <SectionHeading
          title="Projects"
          subtitle="All Work"
          alignment="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
