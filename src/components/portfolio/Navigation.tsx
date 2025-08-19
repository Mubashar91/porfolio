import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Sun, Moon, Sparkles, Zap } from "lucide-react";
import { useTheme } from "next-themes";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'services', 'testimonials', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
    setActiveSection(sectionId);
  };

  const navItems = [
    { label: 'Home', section: 'hero', icon: Sparkles },
    { label: 'About', section: 'about', icon: Zap },
    { label: 'Skills', section: 'skills', icon: Zap },
    { label: 'Projects', section: 'projects', icon: Zap },
    { label: 'Experience', section: 'experience', icon: Zap },
    { label: 'Services', section: 'services', icon: Zap },
    { label: 'Testimonials', section: 'testimonials', icon: Zap },
    { label: 'Contact', section: 'contact', icon: Zap }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-background/90 backdrop-blur-xl shadow-2xl shadow-primary/10' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Enhanced Logo */}
          <button 
            onClick={() => scrollToSection('hero')}
            className="text-xl font-bold text-gradient hover:scale-105 transition-all duration-300 group relative"
          >
            <span className="relative z-10">Mubashar.dev</span>
            <span className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
          </button>
          
          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.section;
              return (
                <button
                  key={item.section}
                  onClick={() => scrollToSection(item.section)}
                  className={`relative text-muted-foreground hover:text-primary transition-all duration-300 group px-3 py-2 rounded-lg ${
                    isActive ? 'text-primary bg-primary/10' : 'hover:bg-primary/5'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur-sm opacity-70"></span>
                  )}
                  
                  {/* Hover underline */}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                  
                  {/* Hover glow effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"></span>
                </button>
              );
            })}
            
            {/* Enhanced Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="ml-4 hover:bg-primary/10 hover:scale-110 transition-all duration-300 relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"></div>
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0 relative z-10" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100 relative z-10" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
          
          {/* Enhanced Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-primary/10 hover:scale-110 transition-all duration-300 relative group"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"></div>
            <div className="relative z-10">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </div>
          </Button>
        </div>
        
        {/* Enhanced Mobile Navigation */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-card/90 backdrop-blur-xl border-t border-border/50 shadow-xl">
            <div className="py-4 space-y-2">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.section;
                return (
                  <button
                    key={item.section}
                    onClick={() => scrollToSection(item.section)}
                    className={`block w-full text-left px-4 py-3 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 rounded-lg mx-2 ${
                      isActive ? 'text-primary bg-primary/20 border-l-4 border-primary' : ''
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <span className="flex items-center gap-2">
                      {isActive && <item.icon className="w-4 h-4 animate-pulse" />}
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;