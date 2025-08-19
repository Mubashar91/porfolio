import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Calendar, MapPin, Building, Sparkles, Briefcase, GraduationCap, Zap, Star } from "lucide-react";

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

const Experience = () => {
  const experienceRef = useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  const experiences = [
    {
      company: "Solvefy",
      position: "Trainee MERN Developer",
      duration: "03/2024 - 07/2024",
      location: "Lahore, Pakistan",
      type: "Internship",
      icon: Briefcase,
      color: "from-blue-500 to-cyan-500",
      description: [
        "Designed and developed responsive, user-friendly web and mobile applications using modern frameworks",
        "Built secure authentication systems with access and refresh tokens",
        "Created and integrated RESTful APIs for smooth communication between frontend and backend",
        "Implemented role-based access control to manage user permissions",
        "Optimized applications for performance, SEO, and cross-device compatibility"
      ],
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "RESTful APIs"]
    },
    {
      company: "Codewire Solution",
      position: "Frontend Developer",
      duration: "06/2024 - 12/2024",
      location: "Vehari, Pakistan",
      type: "Full-time",
      icon: Zap,
      color: "from-purple-500 to-pink-500",
      description: [
        "Collaborated with cross-functional teams to develop and maintain responsive web applications",
        "Designed and implemented intuitive interfaces using modern frontend technologies",
        "Optimized web performance and ensured compatibility across various devices and browsers",
        "Integrated APIs and ensured seamless data flow between frontend and backend systems",
        "Worked closely with clients to gather requirements and deliver customized solutions"
      ],
      technologies: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "Vue.js", "API Integration"]
    }
  ];

  return (
    <section 
      ref={experienceRef.ref}
      id="experience" 
      className="py-20 px-4 bg-card/20 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float opacity-60"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float-slow opacity-40"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className={`transition-all duration-1000 ${experienceRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              <Briefcase className="w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Star className="w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative">
              <span className="relative inline-block">
                <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-70 animate-pulse"></span>
                <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                  Work <span className="text-gradient">Experience</span>
                </span>
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Professional journey and key accomplishments
            </p>
          </div>
        </div>
        
        <div className="relative">
          {/* Animated timeline line */}
          <div className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary transition-all duration-1000 ${
            experienceRef.isVisible ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'
          }`}></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative flex items-center transition-all duration-1000 delay-${300 + index * 200} ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } ${experienceRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Animated timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r from-primary to-accent rounded-full border-4 border-background shadow-glow z-10 animate-pulse">
                  <div className={`absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500 ${
                    activeIndex === index ? 'scale-150 opacity-100' : 'scale-100 opacity-70'
                  }`}></div>
                </div>
                
                {/* Content card */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <Card className="group p-6 bg-card/80 backdrop-blur-sm border-border hover:bg-card/60 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 relative overflow-hidden">
                    {/* Card glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700 blur-xl`}></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${exp.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <exp.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-gradient group-hover:text-primary transition-colors duration-300">{exp.position}</h3>
                            <div className="flex items-center gap-2 text-muted-foreground mt-1">
                              <Building className="w-4 h-4" />
                              <span className="group-hover:text-foreground transition-colors duration-300">{exp.company}</span>
                              <span className={`px-2 py-1 bg-gradient-to-r ${exp.color} text-white text-xs rounded-md shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                                {exp.type}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1 group-hover:text-primary transition-colors duration-300">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center gap-1 group-hover:text-primary transition-colors duration-300">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      
                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start group-hover:text-foreground transition-colors duration-300">
                            <span className={`w-2 h-2 bg-gradient-to-r ${exp.color} rounded-full mt-2 mr-3 flex-shrink-0 group-hover:scale-125 transition-transform duration-300`}></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <span 
                            key={i}
                            className="px-2 py-1 bg-secondary/50 backdrop-blur-sm text-xs rounded-md text-secondary-foreground border border-border/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-pointer group-hover:scale-105 transform origin-center"
                            style={{ transitionDelay: `${i * 50}ms` }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Enhanced Education section */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${experienceRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-border hover:bg-card/60 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 inline-block group relative overflow-hidden">
            {/* Education card glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/20 to-green-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-3">
                <GraduationCap className="w-6 h-6 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold text-gradient group-hover:text-green-500 transition-colors duration-300">Education</h3>
              </div>
              <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">Bachelor's Degree in Information Technology</p>
              <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">University of Education, Lahore, Pakistan</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;