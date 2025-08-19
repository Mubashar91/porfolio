import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react";
import profilePicture from "@/assets/profile-picture.jpg";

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

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="animate-fade-in-up">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                  Welcome to my portfolio
                </span>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  <span className="text-gradient">Muhammad</span>
                  <br />
                  <span className="text-foreground">Mubashar Shahzad</span>
                </h1>
              </div>
              
              <div className="h-12 mb-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <p className="text-xl md:text-2xl text-muted-foreground">
                  {typedText}
                  <span className="border-r-2 border-primary animate-pulse ml-1"></span>
                </p>
              </div>
            </div>

            {/* Education Section */}
            <div className="animate-fade-in-up bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border/50" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-lg font-semibold text-gradient mb-4">Education</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-foreground">Bachelor of Science in Information Technology</h4>
                    <p className="text-muted-foreground text-sm">University of Education, Lahore</p>
                    <p className="text-muted-foreground text-xs">2020 - 2024</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-foreground">Frontend Development Certification</h4>
                    <p className="text-muted-foreground text-sm">Self-Paced Learning & Projects</p>
                    <p className="text-muted-foreground text-xs">2023 - Present</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Recent IT graduate passionate about creating innovative web applications. 
                Expanding expertise into full-stack development with a focus on modern technologies and user-centric design.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
              <Button variant="hero" size="xl" onClick={() => scrollToSection('projects')} className="shadow-lg hover:shadow-xl transition-all duration-300">
                View My Work
              </Button>
              <Button variant="glow" size="xl" className="shadow-lg hover:shadow-xl transition-all duration-300">
                <Download className="w-5 h-5" />
                Download CV
              </Button>
            </div>
            
            <div className="flex gap-6 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
              <a 
                href="https://linkedin.com/in/m-mubashar-web-designer-shahzad-414123239" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card hover:bg-card/80 transition-smooth hover-glow"
              >
                <Linkedin className="w-6 h-6 text-primary" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card hover:bg-card/80 transition-smooth hover-glow"
              >
                <Github className="w-6 h-6 text-primary" />
              </a>
              <a 
                href="mailto:mmubasharshahzad40@gmail.com"
                className="p-3 rounded-full bg-card hover:bg-card/80 transition-smooth hover-glow"
              >
                <Mail className="w-6 h-6 text-primary" />
              </a>
            </div>
          </div>

          {/* Right Content - Profile Picture */}
          <div className="flex justify-center lg:justify-end animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
              
              {/* Main profile container */}
              <div className="relative bg-gradient-to-br from-card via-card/80 to-card/60 p-6 rounded-2xl backdrop-blur-sm border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                <Avatar className="w-64 h-64 md:w-80 md:h-80 ring-4 ring-primary/30 hover:ring-primary/50 transition-all duration-500">
                  <AvatarImage src={profilePicture} alt="Muhammad Mubashar Shahzad" className="object-cover" />
                  <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-primary to-accent text-primary-foreground">MS</AvatarFallback>
                </Avatar>
                
                {/* Professional badge */}
                <div className="absolute bottom-2 left-2 right-2 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border/50">
                  <p className="text-sm font-medium text-center text-foreground">Frontend Developer</p>
                  <p className="text-xs text-center text-muted-foreground">Available for opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('about')}
          className="p-2 rounded-full bg-card/50 hover:bg-card transition-smooth"
        >
          <ChevronDown className="w-6 h-6 text-primary" />
        </button>
      </div>
    </section>
  );
};

export default Hero;