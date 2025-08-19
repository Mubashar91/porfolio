import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Smartphone, Globe, Heart, Building2, Newspaper, Shield, Sparkles, Zap, Target, Rocket } from "lucide-react";

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

const Projects = () => {
  const projectsRef = useScrollAnimation();
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  
  const projects = [
    {
      title: "Splitwise-like Expense App",
      description: "Mobile application for expense sharing with secure authentication using access and refresh tokens. Features group expense tracking, balance calculation, and payment settlement.",
      technologies: ["React Native", "Node.js", "Express.js", "MongoDB", "JWT"],
      icon: Smartphone,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Hospital Management System",
      description: "Comprehensive healthcare management platform with patient registration, appointment booking, and doctor management modules. Implements role-based access control.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      icon: Heart,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Software House Website",
      description: "Professional corporate website showcasing company services, portfolio, and client testimonials. Optimized for SEO and fast load times.",
      technologies: ["React", "Tailwind CSS", "Node.js", "SEO Optimization"],
      icon: Building2,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "News Website",
      description: "Fully functional news platform with user-friendly dashboard for content management. Built with focus on responsive design and enhanced user experience.",
      technologies: ["PHP", "Laravel", "Vue.js", "MySQL", "Bootstrap"],
      icon: Newspaper,
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-500/20 to-red-500/20"
    },
    {
      title: "Criminal Record System",
      description: "Comprehensive platform for accessing and managing criminal records, enhancing transparency and efficiency in the criminal justice system.",
      technologies: ["PHP", "Laravel", "Vue.js", "MySQL", "Responsive Design"],
      icon: Shield,
      color: "from-indigo-500 to-purple-500",
      bgColor: "from-indigo-500/20 to-purple-500/20"
    },
    {
      title: "Portfolio Website",
      description: "Modern, animated portfolio website showcasing development skills and projects with smooth animations and responsive design.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      icon: Globe,
      color: "from-cyan-500 to-blue-500",
      bgColor: "from-cyan-500/20 to-blue-500/20"
    }
  ];

  return (
    <section 
      ref={projectsRef.ref}
      id="projects" 
      className="py-20 px-4 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float opacity-60"></div>
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float-slow opacity-40"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className={`transition-all duration-1000 ${projectsRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              <Rocket className="w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Target className="w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative">
              <span className="relative inline-block">
                <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-70 animate-pulse"></span>
                <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                  Featured <span className="text-gradient">Projects</span>
                </span>
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              A showcase of my development work and technical capabilities
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 delay-${200 + index * 150} ${projectsRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <Card 
                className="group bg-card/80 backdrop-blur-sm border-border hover:bg-card/60 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 cursor-pointer overflow-hidden relative"
              >
                {/* Project card glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl`}></div>
                
                {/* Floating particles on hover */}
                {hoveredProject === index && (
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-primary rounded-full animate-twinkle"
                        style={{
                          top: `${Math.random() * 100}%`,
                          left: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 2}s`,
                          opacity: Math.random() * 0.7 + 0.3
                        }}
                      ></div>
                    ))}
                  </div>
                )}
                
                <div className="p-6 relative z-10">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl`}>
                    <project.icon className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300 group-hover:scale-105 transform origin-left">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-2 py-1 bg-secondary/50 backdrop-blur-sm text-xs rounded-md text-secondary-foreground border border-border/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-pointer group-hover:scale-105 transform origin-center"
                        style={{ transitionDelay: `${techIndex * 50}ms` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="glow" size="sm" className="flex-1 group-hover:scale-105 transition-transform duration-300">
                      <ExternalLink className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                      Live Demo
                    </Button>
                    <Button variant="outline" size="sm" className="group-hover:scale-105 transition-transform duration-300">
                      <Github className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                      Code
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;