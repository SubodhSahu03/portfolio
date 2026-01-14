import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "wouter";
import { Scene3D } from "@/components/Scene3D";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useProjects, useSkills, useSocials } from "@/hooks/use-portfolio";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: projects, isLoading: projectsLoading } = useProjects();
  const { data: skills } = useSkills();
  const { data: socials } = useSocials();

  const featuredProjects = projects?.filter(p => p.featured) || [];

  return (
    <div className="relative w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <Scene3D />
        
        <div className="container relative z-10 px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-mono mb-6 backdrop-blur-md">
                Full Stack Developer & UI Designer
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display leading-tight mb-8">
                Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-accent neon-glow">Digital</span>
                <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">Realities</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                I craft immersive web experiences with modern technologies. 
                Specializing in React, 3D interactions, and scalable backend systems.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/projects">
                  <Button size="lg" className="rounded-full px-8 h-12 text-base bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/25">
                    View My Work <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base border-white/20 bg-transparent hover:bg-white/10 text-white backdrop-blur-sm">
                    Contact Me
                  </Button>
                </Link>
              </div>

              {/* Social Icons */}
              <div className="mt-12 flex items-center justify-center gap-6">
                {socials?.map((social) => (
                  <a 
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 hover:text-primary transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Simple mapping for demonstration - in real app might dynamic component based on icon string */}
                    {social.platform.toLowerCase().includes('github') ? <Github className="w-5 h-5" /> : 
                     social.platform.toLowerCase().includes('linkedin') ? <Linkedin className="w-5 h-5" /> :
                     <ArrowRight className="w-5 h-5" />}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Featured Work" 
            subtitle="Selected Projects" 
          />
          
          {projectsLoading ? (
            <div className="flex justify-center items-center h-64 text-muted-foreground">Loading projects...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <Link href="/projects">
              <Button variant="outline" size="lg" className="rounded-full border-white/10 hover:bg-white/5">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* SKILLS TICKER */}
      <section className="py-16 border-y border-white/5 bg-black/40 backdrop-blur overflow-hidden">
        <div className="container mx-auto px-6 mb-8 text-center">
          <h3 className="text-xl font-display font-bold text-muted-foreground">Technologies & Tools</h3>
        </div>
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex gap-16 px-8">
            {skills?.map((skill) => (
              <span key={skill.id} className="text-2xl font-mono font-bold text-white/30 hover:text-primary transition-colors cursor-default">
                {skill.name}
              </span>
            ))}
            {/* Duplicated for seamless loop */}
            {skills?.map((skill) => (
              <span key={`dup-${skill.id}`} className="text-2xl font-mono font-bold text-white/30 hover:text-primary transition-colors cursor-default">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-8">
            Let's Build Something <br/> 
            <span className="text-gradient">Extraordinary</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            I'm currently available for freelance projects and open to full-time opportunities.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-14 px-10 text-lg rounded-full bg-white text-black hover:bg-gray-200 font-bold shadow-xl shadow-white/10">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
