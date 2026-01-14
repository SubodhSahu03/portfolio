import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen px-6 py-24">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-8">
            About Me
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            I am a B.Tech Computer Science Engineering student specializing 
            in Artificial Intelligence and Analytics, with a strong interest
            in building data-driven and intelligent systems.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            I enjoy working on data analytics, exploratory data analysis 
            (EDA), and applied machine learning, using Python and SQL to 
            extract insights, build predictive models, and support data-informed 
            decision making. I focus on clean data pipelines, statistical rigor, 
            and scalable analytical workflows.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Currently, I am seeking internships and entry-level roles 
            in data analytics, data science, or AI-driven domains, where 
            I can contribute to impactful, insight-oriented solutions while 
            continuing to grow as a data-focused software engineer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
