import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ChevronRight, Github, Linkedin, Mail, Download } from "lucide-react";

import heroImg from "@/assets/profile.jpg";

const roles = [
  "Full Stack Developer",
  "MERN Stack Enthusiast",
  "UI/UX Builder",
  "Problem Solver",
];

const TypingText = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 40 : 80;

    if (!deleting && charIndex === current.length) {
      const pause = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (deleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, roleIndex]);

  return (
    <span className="text-accent typing-cursor">
      {roles[roleIndex].slice(0, charIndex)}
    </span>
  );
};

const socialLinks = [
  { icon: Github, href: "https://github.com/Aditya06Prasad", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/aditya-prasad20", label: "LinkedIn" },
  { icon: Mail, href: "mailto:prasadaditya389@gmail.com", label: "Email" },
];

const HeroSection = () => (
  <section
    id="home"
    className="relative flex items-center min-h-screen overflow-hidden pt-28 section-padding"
  >
    {/* Background Glow */}
    <div className="absolute rounded-full top-1/4 -left-32 h-96 w-96 bg-primary/10 blur-3xl" />
    <div className="absolute rounded-full bottom-1/4 -right-32 h-96 w-96 bg-accent/10 blur-3xl" />

    <div className="container relative z-10 grid items-center gap-12 mx-auto md:grid-cols-2">

      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="order-2 md:order-1"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-3 text-sm font-medium tracking-wider uppercase text-muted-foreground"
        >
          Hello, I'm
        </motion.p>

        <h1 className="mb-3 text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
          Aditya <span className="text-gradient">Prasad</span>
        </h1>

        <p className="flex flex-wrap items-center gap-2 mb-2 text-lg font-medium md:text-xl">
          <TypingText />
        </p>

        <p className="max-w-lg mb-8 text-base leading-relaxed text-muted-foreground">
          I build scalable, modern web applications - from AI-powered systems and e-commerce
          platforms to beautiful, user-focused interfaces.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent px-7 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25"
          >
            View Projects
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-2xl glass px-7 py-3.5 font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:glow"
          >
            Contact Me
            <ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Social Icons + Resume Button */}
        <div className="flex items-center gap-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="rounded-xl glass p-2.5 text-muted-foreground transition-all duration-300 hover:text-primary hover:glow"
            >
              <Icon size={20} />
            </a>
          ))}

          {/* Resume Download Button */}
          <a
            href="/AdityaFinalCV.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25"
          >
            <Download size={18} />
            My Resume
          </a>
        </div>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex items-center justify-center order-1 md:order-2"
      >
        <div className="relative w-full max-w-[420px] aspect-[4/5]">

          <div className="w-full h-full p-1 overflow-hidden gradient-border glass-strong rounded-3xl">
            <img
              src={heroImg}
              alt="Aditya Prasad"
              className="object-cover object-center w-full h-full rounded-2xl"
            />
          </div>

          <div className="absolute w-20 h-20 rounded-full -right-4 -bottom-4 bg-primary/20 blur-sm animate-float" />
          <div
            className="absolute rounded-full -top-4 -left-4 h-14 w-14 bg-accent/15 blur-sm animate-float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute w-8 h-8 rounded-full top-1/2 -right-8 bg-accent/20 animate-float"
            style={{ animationDelay: "1.5s" }}
          />
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;