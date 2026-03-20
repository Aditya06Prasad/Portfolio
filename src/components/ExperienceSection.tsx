import { motion } from "framer-motion";
import { Briefcase, BookOpen } from "lucide-react";

const items = [
  {
    icon: Briefcase,
    title: "Full Stack Development Training",
    sub: "React & Node.js",
    desc: "Intensive training covering API development, scalable architecture, and deployment-ready applications. Built real-world projects with modern tooling.",
  },
  {
    icon: BookOpen,
    title: "Networking & System Design",
    sub: "Hands-on Experience",
    desc: "Gained practical experience with networking concepts, system design principles, and cloud deployment strategies through coursework and personal projects.",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="container mx-auto max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Experience & <span className="text-gradient">Training</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
          My professional journey and continuous learning path.
        </p>
      </motion.div>

      <div className="relative border-l-2 border-primary/30 ml-4">
        {items.map(({ icon: Icon, title, sub, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="mb-10 ml-8 relative"
          >
            <div className="absolute -left-[2.85rem] top-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border-2 border-primary">
              <Icon size={18} className="text-primary" />
            </div>
            <div className="glass rounded-2xl p-5 hover-lift gradient-border">
              <h3 className="font-bold text-foreground">{title}</h3>
              <p className="text-sm text-accent font-medium mb-2">{sub}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
