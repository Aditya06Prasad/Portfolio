import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "OneCart",
    subtitle: "E-Commerce Platform with Voice Assistant",
    desc: "Full-featured MERN stack e-commerce platform with user/admin dashboards, Google OAuth, Razorpay integration, and an AI voice assistant for navigation. Improved efficiency by 40%.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Razorpay", "OAuth"],
    github: "https://github.com/Aditya06Prasad",
  },
  {
    title: "MHRD Dashboard",
    subtitle: "Education Data Visualization",
    desc: "Interactive dashboard visualizing education data from MHRD with literacy maps, dynamic graphs, and a light/dark mode toggle for accessibility.",
    tech: ["React", "D3.js", "Tailwind CSS", "REST API"],
    github: "https://github.com/Aditya06Prasad",
  },
  {
    title: "VendorVerse",
    subtitle: "Vendor Marketplace Website",
    desc: "Dynamic vendor platform with advanced filtering, sorting, cart functionality, and a fully responsive UI built with Tailwind CSS.",
    tech: ["JavaScript", "Tailwind CSS", "Node.js", "MongoDB"],
    github: "https://github.com/Aditya06Prasad",
  },
  {
    title: "AI Medical Imaging",
    subtitle: "Healthcare Diagnostics System",
    desc: "AI-powered medical imaging system for healthcare diagnostics and decision support, leveraging machine learning for accurate analysis.",
    tech: ["Python", "Flask", "TensorFlow", "React"],
    github: "https://github.com/Aditya06Prasad",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding">
    <div className="container mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
          A selection of projects that showcase my skills and creativity.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 group hover-lift hover:glow transition-all duration-300 gradient-border"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-gradient transition-colors">{p.title}</h3>
                <p className="text-sm text-accent font-medium">{p.subtitle}</p>
              </div>
              <div className="flex gap-2">
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl glass text-muted-foreground hover:text-primary hover:glow transition-all duration-300" aria-label="GitHub">
                  <Github size={16} />
                </a>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl glass text-muted-foreground hover:text-accent hover:glow-accent transition-all duration-300" aria-label="Demo">
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
