import { motion } from "framer-motion";

type SkillCategory = { title: string; skills: { name: string; level: number }[] };

const categories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "C++", level: 85 },
      { name: "Python", level: 80 },
      { name: "Java", level: 75 },
      { name: "HTML/CSS", level: 95 },
      { name: "C", level: 70 },
    ],
  },
  {
    title: "Frameworks & Tools",
    skills: [
      { name: "React.js", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Git", level: 85 },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Team Collaboration", level: 95 },
      { name: "Critical Thinking", level: 90 },
      { name: "Leadership", level: 85 },
      { name: "Adaptability", level: 90 },
    ],
  },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => (
  <div className="mb-4">
    <div className="flex justify-between text-sm mb-1.5">
      <span className="font-medium text-foreground">{name}</span>
      <span className="text-muted-foreground">{level}%</span>
    </div>
    <div className="h-2 rounded-full bg-secondary/80 overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay }}
      />
    </div>
  </div>
);

const SkillsSection = () => (
  <section id="skills" className="section-padding relative">
    <div className="absolute inset-0 bg-secondary/20" />
    <div className="container mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          My <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
          Technologies and tools I work with on a daily basis.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.15 }}
            className="glass rounded-2xl p-6 hover-lift gradient-border"
          >
            <h3 className="font-bold text-lg mb-5 text-gradient inline-block">{cat.title}</h3>
            {cat.skills.map((s, si) => (
              <SkillBar key={s.name} {...s} delay={ci * 0.15 + si * 0.08} />
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
