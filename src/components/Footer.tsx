import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-white/10 py-8 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Aditya Prasad. Built with 💜
      </p>
      <div className="flex gap-3">
        {[
          { icon: Github, href: "https://github.com/Aditya06Prasad" },
          { icon: Linkedin, href: "https://linkedin.com/in/aditya-prasad20" },
          { icon: Mail, href: "mailto:prasadaditya389@gmail.com" },
        ].map(({ icon: Icon, href }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl text-muted-foreground hover:text-primary hover:glow transition-all duration-300">
            <Icon size={18} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
