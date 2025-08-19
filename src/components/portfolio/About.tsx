import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Code, Laptop, Users, Target, Sparkles, Zap, Heart, Star } from "lucide-react";
import profilePicture from "@/assets/profile-picture.jpg";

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

const About = () => {
  const aboutRef = useScrollAnimation();
  
  const highlights = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Specialized in MERN & MEAN stack with modern frameworks",
      color: "text-blue-500"
    },
    {
      icon: Laptop,
      title: "Frontend Excellence", 
      description: "Creating responsive, user-centric web applications",
      color: "text-green-500"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Working with cross-functional teams to deliver quality solutions",
      color: "text-purple-500"
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Focused on continuous learning and professional growth",
      color: "text-orange-500"
    }
  ];

  return (
    <section 
      ref={aboutRef.ref}
      id="about" 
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
          <div className={`transition-all duration-1000 ${aboutRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              <Zap className="w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Heart className="w-4 h-4 text-pink-500 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative">
              <span className="relative inline-block">
                <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-70 animate-pulse"></span>
                <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                  About <span className="text-gradient">Me</span>
                </span>
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Recent IT graduate with hands-on experience in modern web development
            </p>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className={`transition-all duration-1000 delay-200 ${aboutRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex items-center gap-6 mb-8 group">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl opacity-70 animate-pulse"></div>
                  <Avatar className="w-24 h-24 ring-4 ring-primary/20 hover:ring-primary/40 transition-all duration-500 hover:scale-105 relative z-10">
                    <AvatarImage src={profilePicture} alt="Muhammad Mubashar Shahzad" className="object-cover" />
                    <AvatarFallback className="text-xl font-bold bg-gradient-to-br from-primary to-accent text-primary-foreground">MS</AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gradient group-hover:scale-105 transition-transform duration-300">Muhammad Mubashar Shahzad</h3>
                  <p className="text-muted-foreground">MERN & MEAN Stack Developer</p>
                </div>
              </div>
            </div>
            
            <div className={`transition-all duration-1000 delay-400 ${aboutRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-semibold mb-4 text-gradient flex items-center gap-2">
                <Star className="w-6 h-6 text-primary animate-pulse" />
                My Journey
              </h3>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-xl blur-md opacity-70"></div>
                <div className="relative backdrop-blur-sm p-6 rounded-xl border border-border/10">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    I'm a recent IT graduate currently working as a Frontend Developer, passionate about 
                    expanding my skill set by exploring backend technologies. My goal is to become a 
                    comprehensive Full-Stack Developer who can contribute to innovative projects.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    I excel at applying theoretical knowledge from my academic studies to real-world 
                    problem-solving, and I'm eager to enhance my practical skills in a professional 
                    software development environment.
                  </p>
                </div>
              </div>
            </div>
            
            <div className={`transition-all duration-1000 delay-600 ${aboutRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent animate-pulse" />
                Contact Information
              </h4>
              <div className="space-y-2 text-muted-foreground">
                <p className="hover:text-primary transition-colors duration-300 cursor-pointer">📧 mmubasharshahzad40@gmail.com</p>
                <p className="hover:text-primary transition-colors duration-300 cursor-pointer">📞 0309 6403160</p>
                <p className="hover:text-primary transition-colors duration-300 cursor-pointer">📍 Mian Channu, Pakistan</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`transition-all duration-1000 delay-${800 + index * 200} ${aboutRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              >
                <Card 
                  className="p-6 bg-card/80 backdrop-blur-sm border-border hover:bg-card/60 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 cursor-pointer group relative overflow-hidden"
                >
                  {/* Card glow effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                  
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-background/80 to-background/40 border border-border/50 group-hover:border-primary/30 transition-all duration-300 mb-4 flex items-center justify-center`}>
                      <item.icon className={`w-6 h-6 ${item.color} group-hover:scale-110 transition-transform duration-300`} />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;