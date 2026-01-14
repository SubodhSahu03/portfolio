import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

export default function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-xl w-full text-center"
      >
        <h1 className="text-5xl font-display font-bold mb-6">
          Get in Touch
        </h1>

        <p className="text-muted-foreground mb-10">
          I’m open to internships, full-time roles, and freelance opportunities.
          Feel free to reach out through any platform below.
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sahu.subodh03@email.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 transition"
          >
            <Mail className="w-6 h-6" />
          </a>

          <a
            href="https://linkedin.com/in/subodhsahu03"
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 transition"
          >
            <Linkedin className="w-6 h-6" />
          </a>

          <a
            href="https://github.com/SubodhSahu03"
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 transition"
          >
            <Github className="w-6 h-6" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
