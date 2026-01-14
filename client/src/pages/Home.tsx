import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Github, Linkedin } from "lucide-react";
import { Link } from "wouter";

import Experience from "@/components/three/Experience";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";

import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { socials } from "@/data/socials";

export default function Home() {
  const allProjects = projects;

  return (
    <div className="relative w-full overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <section id ="Home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">

        {/* 3D Background */}
        <div className="absolute inset-0 -z-10">
          <Experience />
        </div>

        <div className="container relative z-10 px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-mono mb-6 backdrop-blur-md">
                Software Developer
              </span>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display leading-tight mb-8">
                Building{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-accent neon-glow">
                  AI-Driven
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                  Solutions
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                I develop AI-powered and data-driven systems, applying machine learning, analytics, and statistical modeling to extract insights, build predictive solutions, and deliver scalable, intelligent applications.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/projects">
                  <Button size="lg" className="rounded-full px-8 h-12 text-base bg-primary hover:bg-primary/90 font-bold shadow-lg shadow-primary/25">
                    View My Work <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>

                <Link href="/contact">
                  <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base border-white/20 bg-transparent hover:bg-white/10 backdrop-blur-sm">
                    Contact Me
                  </Button>
                </Link>
              </div>

              {/* Social Icons */}
              <div className="mt-12 flex items-center justify-center gap-6">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 hover:text-primary transition-all duration-300 hover:-translate-y-1"
                  >
                    {social.platform.toLowerCase().includes("github") ? (
                      <Github className="w-5 h-5" />
                    ) : (
                      <Linkedin className="w-5 h-5" />
                    )}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section id ="projects" className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Projects"
            subtitle="My Works"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/projects">
              <Button variant="outline" size="lg" className="rounded-full border-white/10 hover:bg-white/5">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section id ="contact"className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-8">
            Let's Build Something <br />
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
