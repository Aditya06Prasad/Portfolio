import { motion } from "framer-motion";
import { Award, Cloud, Network, Bot } from "lucide-react";

const certs = [
  { icon: Bot, title: "Infosys Generative AI Certification", desc: "Comprehensive certification covering generative AI concepts and applications." },
  { icon: Award, title: "Full Stack Development Certification", desc: "LPU certified in full-stack web development with MERN stack technologies." },
  { icon: Cloud, title: "Cloud Computing — NPTEL", desc: "National-level certification in cloud computing fundamentals and architecture." },
  { icon: Network, title: "Computer Networking — Coursera", desc: "Networking concepts, protocols, and real-world system building with Flask, Redis & Celery." },
];

const AchievementsSection = () => (
  <section id="achievements" className="section-padding relative">
    <div className="absolute inset-0 bg-secondary/20" />
    <div className="container mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Achievements & <span className="text-gradient">Certifications</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
          Recognitions and certifications that validate my skills.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {certs.map(({ icon: Icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 flex gap-4 items-start hover-lift hover:glow transition-all duration-300 gradient-border"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center shrink-0">
              <Icon className="text-primary" size={22} />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
