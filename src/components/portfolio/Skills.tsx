import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Code, Database, Smartphone, Sparkles, Zap, Target, TrendingUp } from "lucide-react";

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

const Skills = () => {
  const skillsRef = useScrollAnimation();
  const [animatedSkills, setAnimatedSkills] = useState<{[key: string]: boolean}>({});
  
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code,
      color: "text-blue-500",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Angular.js", level: 85 },
        { name: "Vue.js", level: 80 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Bootstrap", level: 90 }
      ]
    },
    {
      title: "Backend",
      icon: Database,
      color: "text-green-500",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "PHP Laravel", level: 75 },
        { name: "RESTful APIs", level: 90 },
        { name: "Authentication", level: 85 }
      ]
    },
    {
      title: "Mobile & Tools",
      icon: Smartphone,
      color: "text-purple-500",
      skills: [
        { name: "React Native", level: 80 },
        { name: "Git/GitHub", level: 90 },
        { name: "MongoDB", level: 80 },
        { name: "MySQL", level: 75 },
        { name: "SEO Optimization", level: 85 }
      ]
    }
  ];

  useEffect(() => {
    if (skillsRef.isVisible) {
      // Animate skills progressively
      skillCategories.forEach((category, categoryIndex) => {
        setTimeout(() => {
          category.skills.forEach((skill, skillIndex) => {
            setTimeout(() => {
              setAnimatedSkills(prev => ({
                ...prev,
                [`${category.title}-${skill.name}`]: true
              }));
            }, skillIndex * 200);
          });
        }, categoryIndex * 500);
      });
    }
  }, [skillsRef.isVisible]);

  return (
    <section 
      ref={skillsRef.ref}
      id="skills" 
      className="py-20 px-4 bg-card/20 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float opacity-60"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float-slow opacity-40"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className={`transition-all duration-1000 ${skillsRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              <Target className="w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
              <TrendingUp className="w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative">
              <span className="relative inline-block">
                <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-70 animate-pulse"></span>
                <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                  Technical <span className="text-gradient">Skills</span>
                </span>
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Expertise in modern web development technologies
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className={`transition-all duration-1000 delay-${200 + categoryIndex * 200} ${skillsRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
            >
              <Card 
                className="p-6 bg-card/80 backdrop-blur-sm border-border hover:bg-card/60 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 group relative overflow-hidden"
              >
                {/* Card glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-background/80 to-background/40 border border-border/50 group-hover:border-primary/30 transition-all duration-300 flex items-center justify-center ${category.color}`}>
                      <category.icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold text-gradient group-hover:text-primary transition-colors duration-300">{category.title}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium group-hover:text-primary transition-colors duration-300">{skill.name}</span>
                          <span className="text-xs text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-secondary/50 rounded-full h-2 overflow-hidden">
                          <div 
                            className={`bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000 ease-out ${
                              animatedSkills[`${category.title}-${skill.name}`] ? 'w-full' : 'w-0'
                            }`}
                            style={{ 
                              width: animatedSkills[`${category.title}-${skill.name}`] ? `${skill.level}%` : '0%'
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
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

export default Skills;