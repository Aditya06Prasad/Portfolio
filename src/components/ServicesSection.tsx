import { motion } from "framer-motion";
import { Globe, Layout, Palette, Server, Plug } from "lucide-react";

const services = [
  { icon: Globe, title: "Full Stack Web Development", desc: "End-to-end MERN stack applications with scalable architecture and clean code." },
  { icon: Layout, title: "Responsive Web Design", desc: "Mobile-first, pixel-perfect designs that work seamlessly across all devices." },
  { icon: Palette, title: "UI/UX Development", desc: "Beautiful interfaces built with Tailwind CSS and modern design principles." },
  { icon: Server, title: "Backend API Development", desc: "RESTful APIs with Node.js and Express, optimized for performance and security." },
  { icon: Plug, title: "Integration Services", desc: "Payment gateways, auth systems, third-party APIs, and cloud deployments." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding relative">
    <div className="absolute inset-0 bg-secondary/20" />
    <div className="container mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          My <span className="text-gradient">Services</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
          What I can do for you and your business.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 text-center hover-lift hover:glow transition-all duration-300 group gradient-border"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:from-primary/30 group-hover:to-accent/20 transition-colors">
              <Icon className="text-primary" size={26} />
            </div>
            <h3 className="font-bold text-foreground mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
