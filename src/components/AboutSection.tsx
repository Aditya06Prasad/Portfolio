import { motion } from "framer-motion";
import { GraduationCap, Code2, Users, Lightbulb } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "B.Tech CSE", sub: "LPU • CGPA 7.13" },
  { icon: Code2, label: "Full Stack Dev", sub: "MERN Specialist" },
  { icon: Users, label: "Team Leader", sub: "Collaborative mindset" },
  { icon: Lightbulb, label: "Problem Solver", sub: "Innovative thinker" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
          Passionate developer turning complex problems into simple, beautiful solutions.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I'm Aditya Prasad, a passionate Full Stack Developer currently pursuing my B.Tech in Computer Science and Engineering at Lovely Professional University. I specialize in the MERN stack and love crafting scalable, user-friendly web applications.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            With a strong foundation in data structures, algorithms, and modern web technologies, I bring a problem-solving mindset and adaptability to every project. My experience spans building e-commerce platforms with voice assistants, interactive dashboards, and AI-powered healthcare systems.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I thrive in collaborative environments and am driven by continuous learning, leadership, and the desire to build impactful digital products.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {highlights.map(({ icon: Icon, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass rounded-2xl p-5 text-center hover-lift hover:glow transition-all duration-300 gradient-border"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Icon className="text-primary" size={24} />
              </div>
              <p className="font-semibold text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground mt-1">{sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
