import { Github, Linkedin, Mail, Heart, Sparkles, Zap, Star } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card/50 border-t border-border py-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-2xl animate-float opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-2xl animate-float-delayed opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-xl animate-float-slow opacity-25"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0 group">
            <h3 className="text-xl font-bold text-gradient mb-2 group-hover:scale-105 transition-transform duration-300 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              Muhammad Mubashar Shahzad
            </h3>
            <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">Full-Stack Developer | MERN & MEAN Specialist</p>
          </div>
          
          <div className="flex items-center gap-6">
            <a 
              href="https://linkedin.com/in/m-mubashar-web-designer-shahzad-414123239" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary/80 backdrop-blur-sm hover:bg-secondary/60 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
              <Linkedin className="w-5 h-5 text-primary relative z-10 group-hover:rotate-12 transition-transform duration-300" />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary/80 backdrop-blur-sm hover:bg-secondary/60 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gray-500/0 via-gray-500/20 to-gray-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
              <Github className="w-5 h-5 text-primary relative z-10 group-hover:rotate-12 transition-transform duration-300" />
            </a>
            <a 
              href="mailto:mmubasharshahzad40@gmail.com"
              className="p-3 rounded-full bg-secondary/80 backdrop-blur-sm hover:bg-secondary/60 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/20 to-red-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
              <Mail className="w-5 h-5 text-primary relative z-10 group-hover:rotate-12 transition-transform duration-300" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-2 group hover:text-foreground transition-colors duration-300">
            © {currentYear} Muhammad Mubashar Shahzad. Built with 
            <Heart className="w-4 h-4 text-red-500 group-hover:scale-125 group-hover:animate-pulse transition-all duration-300" />
            using React & Tailwind CSS
            <Star className="w-4 h-4 text-primary animate-twinkle opacity-60" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;