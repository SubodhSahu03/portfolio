import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { useEducation, useCertifications, useSkills } from "@/hooks/use-portfolio";
import { GraduationCap, Award, Briefcase } from "lucide-react";

export default function About() {
  const { data: education } = useEducation();
  const { data: certifications } = useCertifications();
  const { data: skills } = useSkills();

  // Group skills by category
  const skillsByCategory = skills?.reduce((acc, skill) => {
    const cat = skill.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="About Me" 
          subtitle="My Journey & Skills" 
        />

        {/* BIO SECTION */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden relative z-10 border border-white/10 shadow-2xl">
              {/* Placeholder for Profile Image - replace with real one */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                 <span className="text-white/20 font-display text-4xl font-bold">PROFILE IMAGE</span>
                 {/* <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop" alt="Profile" className="w-full h-full object-cover" /> */}
                 {/* <!-- Profile of a developer coding in a dark room --> */}
                 <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop" 
                    alt="Developer Profile" 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" 
                  />
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute top-10 -left-10 w-full h-full border-2 border-primary/20 rounded-2xl -z-0" />
            <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 bg-primary/10 blur-3xl rounded-full -z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-display font-bold mb-6 text-white">
              Passionate about creating intuitive and dynamic user experiences.
            </h3>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              I am a Full Stack Developer with a deep love for design and 3D graphics. 
              My journey began with simple HTML pages and has evolved into building complex, 
              interactive web applications using the latest technologies.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              When I'm not coding, I'm exploring new 3D rendering techniques, contributing 
              to open-source projects, or gaming. I believe in continuous learning and 
              pushing the boundaries of what's possible on the web.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-card border border-white/5">
                <div className="text-4xl font-bold text-primary mb-1">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-white/5">
                <div className="text-4xl font-bold text-accent mb-1">50+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* SKILLS SECTION */}
        <div className="mb-24">
          <h3 className="text-2xl font-display font-bold mb-8 text-center">Technical Proficiency</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skillsByCategory || {}).map(([category, categorySkills], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card/50 backdrop-blur-sm p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors"
              >
                <h4 className="text-lg font-bold mb-4 capitalize text-primary">{category}</h4>
                <div className="space-y-4">
                  {categorySkills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.proficiency}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-primary to-accent" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* EDUCATION & CERTIFICATIONS */}
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold">Education</h3>
            </div>
            
            <div className="space-y-8 pl-4 border-l-2 border-white/10">
              {education?.map((edu) => (
                <div key={edu.id} className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                  <div className="mb-1 text-sm text-primary font-mono">{edu.year}</div>
                  <h4 className="text-xl font-bold">{edu.degree}</h4>
                  <div className="text-white/70 mb-2">{edu.institution}</div>
                  <p className="text-muted-foreground text-sm">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-full bg-accent/10 text-accent">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold">Certifications</h3>
            </div>

            <div className="grid gap-4">
              {certifications?.map((cert) => (
                <a 
                  key={cert.id} 
                  href={cert.credentialUrl || "#"} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-card border border-white/5 hover:bg-white/5 hover:border-accent/30 transition-all group"
                >
                  <div>
                    <h4 className="font-bold group-hover:text-accent transition-colors">{cert.name}</h4>
                    <div className="text-sm text-muted-foreground">{cert.issuer} • {cert.year}</div>
                  </div>
                  <Briefcase className="w-5 h-5 text-muted-foreground group-hover:text-accent" />
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
