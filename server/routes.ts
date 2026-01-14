import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Projects
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  });

  // Skills
  app.get(api.skills.list.path, async (req, res) => {
    const skills = await storage.getSkills();
    res.json(skills);
  });

  // Education
  app.get(api.education.list.path, async (req, res) => {
    const education = await storage.getEducation();
    res.json(education);
  });

  // Certifications
  app.get(api.certifications.list.path, async (req, res) => {
    const certifications = await storage.getCertifications();
    res.json(certifications);
  });

  // Socials
  app.get(api.socials.list.path, async (req, res) => {
    const socials = await storage.getSocials();
    res.json(socials);
  });

  // Contact
  app.post(api.contact.send.path, async (req, res) => {
    try {
      const input = api.contact.send.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const projects = await storage.getProjects();
  if (projects.length === 0) {
    console.log("Seeding database...");
    
    // Seed Projects
    await storage.createProject({
      title: "Neon Cyberpunk City",
      description: "A procedurally generated 3D city environment built with Three.js and WebGL. Features dynamic lighting, weather systems, and interactive fly-through camera controls.",
      imageUrl: "https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&q=80",
      projectUrl: "#",
      githubUrl: "#",
      techStack: ["Three.js", "WebGL", "React", "GLSL"],
      featured: true
    });
    
    await storage.createProject({
      title: "AI Neural Interface",
      description: "Data visualization dashboard representing neural network activity in real-time. Uses instanced mesh rendering for high-performance particle systems.",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80",
      projectUrl: "#",
      githubUrl: "#",
      techStack: ["React Three Fiber", "D3.js", "TypeScript", "Python"],
      featured: true
    });
    
    await storage.createProject({
      title: "Space Exploration VR",
      description: "An immersive VR experience allowing users to explore the solar system. Built with WebXR standards for cross-platform compatibility.",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80",
      projectUrl: "#",
      githubUrl: "#",
      techStack: ["WebXR", "A-Frame", "Vue.js"],
      featured: false
    });

    // Seed Skills
    await storage.createSkill({ name: "React / Next.js", category: "frontend", proficiency: 95 });
    await storage.createSkill({ name: "Three.js / R3F", category: "3d", proficiency: 90 });
    await storage.createSkill({ name: "TypeScript", category: "frontend", proficiency: 85 });
    await storage.createSkill({ name: "Node.js", category: "backend", proficiency: 80 });
    await storage.createSkill({ name: "WebGL / GLSL", category: "3d", proficiency: 75 });
    await storage.createSkill({ name: "PostgreSQL", category: "backend", proficiency: 70 });
    await storage.createSkill({ name: "Blender", category: "tools", proficiency: 60 });

    // Seed Education
    await storage.createEducation({
      degree: "Master of Computer Science",
      institution: "Tech Institute of Innovation",
      year: "2020 - 2022",
      description: "Specialized in Computer Graphics and Human-Computer Interaction."
    });
    
    await storage.createEducation({
      degree: "Bachelor of Engineering",
      institution: "State University",
      year: "2016 - 2020",
      description: "Major in Software Engineering with a minor in Digital Arts."
    });

    // Seed Certifications
    await storage.createCertification({
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      year: "2023",
      credentialUrl: "#"
    });
    
    await storage.createCertification({
      name: "Meta React Native Specialization",
      issuer: "Meta",
      year: "2022",
      credentialUrl: "#"
    });

    // Seed Socials
    await storage.createSocial({ platform: "GitHub", url: "https://github.com", icon: "Github" });
    await storage.createSocial({ platform: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" });
    await storage.createSocial({ platform: "Twitter", url: "https://twitter.com", icon: "Twitter" });
    
    console.log("Database seeded successfully!");
  }
}
