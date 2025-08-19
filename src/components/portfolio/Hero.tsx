import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, ChevronDown, Sparkles, Zap } from "lucide-react";

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const fullText = "MERN & MEAN Stack Developer";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadCV = () => {
    // Direct download link to Google Drive CV
    const cvDownloadUrl = 'https://drive.google.com/uc?export=download&id=1Fd9JK4jpGyayxM7QrgUuM_T5pfVfPlgv';
    
    // Create a temporary link element and trigger download
    const link = document.createElement('a');
    link.href = cvDownloadUrl;
    link.download = 'Mubashar_Shahzad_CV.pdf'; // Set the filename for download
    link.target = '_blank'; // Open in new tab as fallback
    
    // Append to DOM, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };



  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Enhanced animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main floating elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl animate-float opacity-70"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-3xl animate-float-delayed opacity-70"></div>
        <div className="absolute top-3/4 left-2/3 w-[300px] h-[300px] bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-float-slow opacity-60"></div>
        
        {/* Additional floating particles */}
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-2xl animate-float-fast opacity-50"></div>
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 rounded-full blur-2xl animate-float-medium opacity-40"></div>
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
        </div>
        
        {/* Floating stars/particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: Math.random() * 0.7 + 0.3
              }}
            ></div>
          ))}
        </div>
        
        {/* Animated geometric shapes */}
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-primary/20 rotate-45 animate-rotate-slow opacity-30"></div>
        <div className="absolute top-1/4 right-1/3 w-12 h-12 border border-accent/20 rounded-full animate-scale-pulse opacity-40"></div>
        <div className="absolute bottom-1/4 left-1/2 w-20 h-20 border border-primary/20 rotate-45 animate-rotate-slow opacity-25" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="text-center space-y-12">
          {/* Header Section */}
            <div className="animate-fade-in-up">
            <div className="mb-8">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                  <Zap className="w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
                </div>
                <span className="px-6 py-3 bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-sm text-primary rounded-full text-sm font-medium border border-primary/30 shadow-lg hover:shadow-primary/20 transition-all duration-500 hover:scale-105 animate-bounce-slow">
                  Welcome to my portfolio
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 relative">
                <span className="relative inline-block">
                  <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-70 animate-pulse"></span>
                  <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                    Muhammad
                  </span>
                </span>
                <br />
                <span className="text-foreground relative z-10 drop-shadow-lg animate-fade-in-up" style={{ animationDelay: '0.3s' }}>Mubashar Shahzad</span>
              </h1>
              
              {/* Enhanced typing animation */}
              <div className="h-20 mb-8 relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-xl blur-md"></div>
                <p className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-medium relative">
                  {typedText}
                  <span className="border-r-2 border-primary animate-pulse ml-2"></span>
                </p>
                </div>
              </div>
            </div>
            


          {/* Description */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
            <div className="max-w-4xl mx-auto relative">
              <div className="absolute -inset-6 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-xl blur-md opacity-70"></div>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8 relative backdrop-blur-sm p-8 rounded-xl border border-border/10">
                <span className="text-primary font-semibold animate-pulse-glow">Passionate</span> IT graduate with expertise in modern web technologies. 
                Specializing in <span className="text-accent font-semibold animate-pulse-glow" style={{ animationDelay: '1s' }}>full-stack development</span> with a focus on scalable, 
                user-centric applications and <span className="text-primary font-semibold animate-pulse-glow" style={{ animationDelay: '2s' }}>cutting-edge frameworks</span>.
              </p>
            </div>
            </div>
            
          {/* Action Buttons */}
          <div className="animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
            <div className="flex flex-wrap justify-center gap-6">
              <Button 
                variant="hero" 
                size="xl" 
                onClick={() => scrollToSection('projects')} 
                className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group px-10 py-8 text-xl relative overflow-hidden"
              >
                {/* Button glow effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 -translate-x-full animate-shimmer group-hover:animate-none"></span>
                <span className="relative z-10 group-hover:translate-x-1 transition-transform duration-300">View My Work</span>
                <ChevronDown className="w-6 h-6 ml-3 relative z-10 group-hover:translate-y-1 transition-transform duration-300" />
              </Button>
              <Button 
                variant="glow" 
                size="xl" 
                className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group px-10 py-8 text-xl relative overflow-hidden"
                onClick={handleDownloadCV}
              >
                {/* Button glow effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 -translate-x-full animate-shimmer group-hover:animate-none"></span>
                <Download className="w-6 h-6 mr-3 relative z-10 group-hover:animate-bounce" />
                <span className="relative z-10">Download CV</span>
              </Button>
            </div>
            </div>
            
          {/* Social Links */}
          <div className="animate-fade-in-up" style={{ animationDelay: '1.5s' }}>
            <div className="flex justify-center gap-6">
              <a 
                href="https://linkedin.com/in/m-mubashar-web-designer-shahzad-414123239" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-full bg-card/50 hover:bg-card/80 transition-all duration-300 hover:scale-110 hover:shadow-lg group border border-border/50 hover:border-primary/50 relative overflow-hidden"
              >
                {/* Link glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                <Linkedin className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300 relative z-10" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-full bg-card/50 hover:bg-card/80 transition-all duration-300 hover:scale-110 hover:shadow-lg group border border-border/50 hover:border-primary/50 relative overflow-hidden"
              >
                {/* Link glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                <Github className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300 relative z-10" />
              </a>
              <a 
                href="mailto:mmubasharshahzad40@gmail.com"
                className="p-4 rounded-full bg-card/50 hover:bg-card/80 transition-all duration-300 hover:scale-110 hover:shadow-lg group border border-border/50 hover:border-primary/50 relative overflow-hidden"
              >
                {/* Link glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                <Mail className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300 relative z-10" />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('about')}
          className="p-4 rounded-full bg-card/50 hover:bg-card transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 hover:scale-110 group border border-border/50 hover:border-primary/30"
        >
          <ChevronDown className="w-6 h-6 text-primary group-hover:animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default Hero;