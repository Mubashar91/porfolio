import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Sparkles, MessageCircle, Zap, Heart, Star, Globe } from "lucide-react";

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

const Contact = () => {
  const contactRef = useScrollAnimation();
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<number | null>(null);
  
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "mmubasharshahzad40@gmail.com",
      href: "mailto:mmubasharshahzad40@gmail.com",
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "0309 6403160",
      href: "tel:+923096403160",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Mian Channu, Pakistan",
      href: "https://maps.google.com",
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/20 to-pink-500/20"
    }
  ];

  return (
    <section 
      ref={contactRef.ref}
      id="contact" 
      className="py-20 px-4 relative overflow-hidden"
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
        
        {/* Floating message bubbles */}
        <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-primary/10 rounded-full animate-float-slow opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/3 w-6 h-6 bg-accent/10 rounded-full animate-float-medium opacity-50"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className={`transition-all duration-1000 ${contactRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              <MessageCircle className="w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Heart className="w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative">
              <span className="relative inline-block">
                <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-70 animate-pulse"></span>
                <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                  Get In <span className="text-gradient">Touch</span>
                </span>
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's discuss opportunities and bring ideas to life
            </p>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className={`transition-all duration-1000 delay-200 ${contactRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Globe className="w-6 h-6 text-primary animate-pulse" />
                Let's Connect
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                I'm always interested in new opportunities, challenging projects, and connecting 
                with fellow developers. Whether you have a project in mind or just want to chat 
                about web development, feel free to reach out!
              </p>
            </div>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className={`transition-all duration-1000 delay-${400 + index * 200} ${contactRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
                  onMouseEnter={() => setHoveredInfo(index)}
                  onMouseLeave={() => setHoveredInfo(null)}
                >
                  <Card 
                    className="group p-4 bg-card/80 backdrop-blur-sm border-border hover:bg-card/60 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 relative overflow-hidden cursor-pointer"
                  >
                    {/* Card glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${info.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl`}></div>
                    
                    {/* Floating particles on hover */}
                    {hoveredInfo === index && (
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {[...Array(6)].map((_, i) => (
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
                    
                    <a href={info.href} className="flex items-center gap-4 relative z-10">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl`}>
                        <info.icon className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
                      </div>
                      <div>
                        <p className="font-medium group-hover:text-primary transition-colors duration-300 group-hover:scale-105 transform origin-left">{info.label}</p>
                        <p className="text-muted-foreground text-sm group-hover:text-foreground transition-colors duration-300">{info.value}</p>
                      </div>
                    </a>
                  </Card>
                </div>
              ))}
            </div>
            
            <div className={`flex gap-4 transition-all duration-1000 delay-600 ${contactRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <a 
                href="https://linkedin.com/in/m-mubashar-web-designer-shahzad-414123239" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card/60 transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-primary/20 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                <Linkedin className="w-6 h-6 text-primary relative z-10 group-hover:rotate-12 transition-transform duration-300" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card/60 transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-primary/20 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/0 via-gray-500/20 to-gray-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                <Github className="w-6 h-6 text-primary relative z-10 group-hover:rotate-12 transition-transform duration-300" />
              </a>
            </div>
          </div>
          
          {/* Enhanced Contact Form */}
          <div className={`transition-all duration-1000 delay-300 ${contactRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
            <Card className="p-8 bg-card/80 backdrop-blur-sm border-border hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 relative overflow-hidden group">
              {/* Form glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-primary animate-pulse" />
                  Send a Message
                </h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="group">
                      <label className="text-sm font-medium mb-2 block group-hover:text-primary transition-colors duration-300">Name</label>
                      <Input 
                        placeholder="Your name"
                        className="bg-background/80 backdrop-blur-sm border-border focus:border-primary transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-primary/20"
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>
                    <div className="group">
                      <label className="text-sm font-medium mb-2 block group-hover:text-primary transition-colors duration-300">Email</label>
                      <Input 
                        type="email"
                        placeholder="your.email@example.com"
                        className="bg-background/80 backdrop-blur-sm border-border focus:border-primary transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-primary/20"
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>
                  </div>
                  
                  <div className="group">
                    <label className="text-sm font-medium mb-2 block group-hover:text-primary transition-colors duration-300">Subject</label>
                    <Input 
                      placeholder="Project inquiry, collaboration, etc."
                      className="bg-background/80 backdrop-blur-sm border-border focus:border-primary transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-primary/20"
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                  
                  <div className="group">
                    <label className="text-sm font-medium mb-2 block group-hover:text-primary transition-colors duration-300">Message</label>
                    <Textarea 
                      placeholder="Tell me about your project or how we can work together..."
                      rows={6}
                      className="bg-background/80 backdrop-blur-sm border-border focus:border-primary transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-primary/20 resize-none"
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                  
                  <Button 
                    variant="glow" 
                    size="lg" 
                    className="w-full group-hover:scale-105 transition-transform duration-300 hover:shadow-xl hover:shadow-primary/20"
                  >
                    <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                    Send Message
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;