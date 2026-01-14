import { motion } from "framer-motion";
import { Scene3D } from "@/components/Scene3D";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useProjects } from "@/hooks/use-portfolio";
import { useState } from "react";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();
  const [filter, setFilter] = useState("All");

  // Extract unique tech stacks for filter
  const allTech = projects 
    ? Array.from(new Set(projects.flatMap(p => p.techStack)))
    : [];

  // Sort tech alphabetically and take top 5 most common or just slice for simplicity
  const topFilters = ["All", "React", "TypeScript", "Node.js", "3D", "UI/UX"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects?.filter(p => p.techStack.includes(filter) || (filter === "UI/UX" && p.description.includes("design")));

  return (
    <div className="pt-32 pb-24 min-h-screen relative">
      <div className="fixed inset-0 z-[-1] opacity-20">
        <Scene3D />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="My Projects" 
          subtitle="Explore my latest work" 
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {topFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === f 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105" 
                  : "bg-card border border-white/10 text-muted-foreground hover:bg-white/5 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[1,2,3,4,5,6].map(i => (
               <div key={i} className="h-[400px] bg-card/50 rounded-2xl animate-pulse border border-white/5" />
             ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects?.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        )}

        {filteredProjects?.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects found for this filter.
          </div>
        )}
      </div>
    </div>
  );
}
