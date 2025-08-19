import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card/50 border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold text-gradient mb-2">Muhammad Mubashar Shahzad</h3>
            <p className="text-muted-foreground">Full-Stack Developer | MERN & MEAN Specialist</p>
          </div>
          
          <div className="flex items-center gap-6">
            <a 
              href="https://linkedin.com/in/m-mubashar-web-designer-shahzad-414123239" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-smooth hover-glow"
            >
              <Linkedin className="w-5 h-5 text-primary" />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-smooth hover-glow"
            >
              <Github className="w-5 h-5 text-primary" />
            </a>
            <a 
              href="mailto:mmubasharshahzad40@gmail.com"
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-smooth hover-glow"
            >
              <Mail className="w-5 h-5 text-primary" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
            © {currentYear} Muhammad Mubashar Shahzad. Built with 
            <Heart className="w-4 h-4 text-red-500" />
            using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;