import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Smartphone, Database, Globe, Zap, Shield, Sparkles, Rocket, Target, Star, Heart, Palette } from "lucide-react";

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

const Services = () => {
  const servicesRef = useScrollAnimation();
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const services = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Building responsive, interactive web applications using React, Vue.js, and modern CSS frameworks.",
      features: ["React & Vue.js", "Responsive Design", "Performance Optimization", "Modern CSS"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/20 to-cyan-500/20",
      accentIcon: Palette
    },
    {
      icon: Database,
      title: "Backend Development", 
      description: "Creating robust server-side applications with Node.js, Express, and database integration.",
      features: ["Node.js & Express", "RESTful APIs", "Database Design", "Authentication"],
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/20 to-emerald-500/20",
      accentIcon: Shield
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Developing cross-platform mobile applications using React Native for iOS and Android.",
      features: ["React Native", "Cross-platform", "Native Features", "App Store Deployment"],
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/20 to-pink-500/20",
      accentIcon: Zap
    },
    {
      icon: Globe,
      title: "Full-Stack Solutions",
      description: "End-to-end web application development using MERN and MEAN stack technologies.",
      features: ["MERN Stack", "MEAN Stack", "Complete Solutions", "Scalable Architecture"],
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-500/20 to-red-500/20",
      accentIcon: Rocket
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Optimizing applications for speed, SEO, and user experience across all devices.",
      features: ["Code Splitting", "SEO Optimization", "Core Web Vitals", "Browser Compatibility"],
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-500/20 to-orange-500/20",
      accentIcon: Target
    },
    {
      icon: Shield,
      title: "Security Implementation",
      description: "Implementing secure authentication systems and protecting applications from vulnerabilities.",
      features: ["JWT Authentication", "Role-based Access", "Data Encryption", "Security Audits"],
      color: "from-indigo-500 to-purple-500",
      bgColor: "from-indigo-500/20 to-purple-500/20",
      accentIcon: Heart
    }
  ];

  // Mouse move handler for 3D card effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    
    setMousePosition({ x, y });
    setHoveredService(index);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    setHoveredService(null);
  };

  return (
    <section 
      ref={servicesRef.ref}
      id="services" 
      className="py-20 px-4 bg-muted/30 relative overflow-hidden"
    >
      {/* Enhanced background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-float opacity-60"></div>
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-float-delayed opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-float-slow opacity-40"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/3 left-1/6 w-16 h-16 border border-primary/20 rounded-lg animate-rotate-slow opacity-30"></div>
        <div className="absolute bottom-1/3 right-1/6 w-12 h-12 border border-accent/20 rounded-full animate-float-medium opacity-40"></div>
        <div className="absolute top-2/3 right-1/3 w-20 h-20 border border-primary/20 rotate-45 animate-float-fast opacity-25"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className={`transition-all duration-1000 ${servicesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              <Rocket className="w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Target className="w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative">
              <span className="relative inline-block">
                <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-70 animate-pulse"></span>
                <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                  <span className="text-gradient">Services I Offer</span>
                </span>
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive web development services to bring your ideas to life with modern technologies and best practices.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const AccentIconComponent = service.accentIcon;
            
            return (
              <div
                key={service.title}
                className={`transition-all duration-1000 delay-${200 + index * 150} ${servicesRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              >
                <Card 
                  className="group relative overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-500 cursor-pointer bg-card/80 backdrop-blur-sm"
                  onMouseMove={(e) => handleMouseMove(e, index)}
                  onMouseLeave={handleMouseLeave}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Enhanced card glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl`}></div>
                  
                  {/* Floating particles on hover */}
                  {hoveredService === index && (
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      {[...Array(12)].map((_, i) => (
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
                  
                  {/* Accent icon floating in background */}
                  <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                    <AccentIconComponent className={`w-16 h-16 text-primary animate-float-slow`} />
                  </div>

                  <CardHeader className="text-center pb-4 relative z-10">
                    <div className={`mx-auto mb-4 p-4 rounded-xl bg-gradient-to-br ${service.color} shadow-lg group-hover:shadow-xl transition-all duration-500 w-fit group-hover:scale-110 group-hover:rotate-3`}>
                      <IconComponent className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 group-hover:scale-105 transform origin-center">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="relative z-10">
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <div 
                          key={feature}
                          className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-all duration-300 group-hover:scale-105 transform origin-left"
                          style={{ transitionDelay: `${featureIndex * 100}ms` }}
                        >
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-3 opacity-60 group-hover:opacity-100 transition-all duration-300 group-hover:scale-125 group-hover:animate-pulse`}></div>
                          <span className="group-hover:translate-x-1 transition-transform duration-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  
                  {/* Bottom accent line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;