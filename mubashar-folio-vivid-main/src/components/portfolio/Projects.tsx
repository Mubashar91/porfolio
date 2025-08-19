import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Smartphone, Globe, Heart, Building2, Newspaper, Shield } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Splitwise-like Expense App",
      description: "Mobile application for expense sharing with secure authentication using access and refresh tokens. Features group expense tracking, balance calculation, and payment settlement.",
      technologies: ["React Native", "Node.js", "Express.js", "MongoDB", "JWT"],
      icon: Smartphone,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Hospital Management System",
      description: "Comprehensive healthcare management platform with patient registration, appointment booking, and doctor management modules. Implements role-based access control.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      icon: Heart,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Software House Website",
      description: "Professional corporate website showcasing company services, portfolio, and client testimonials. Optimized for SEO and fast load times.",
      technologies: ["React", "Tailwind CSS", "Node.js", "SEO Optimization"],
      icon: Building2,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "News Website",
      description: "Fully functional news platform with user-friendly dashboard for content management. Built with focus on responsive design and enhanced user experience.",
      technologies: ["PHP", "Laravel", "Vue.js", "MySQL", "Bootstrap"],
      icon: Newspaper,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Criminal Record System",
      description: "Comprehensive platform for accessing and managing criminal records, enhancing transparency and efficiency in the criminal justice system.",
      technologies: ["PHP", "Laravel", "Vue.js", "MySQL", "Responsive Design"],
      icon: Shield,
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Portfolio Website",
      description: "Modern, animated portfolio website showcasing development skills and projects with smooth animations and responsive design.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      icon: Globe,
      color: "from-cyan-500 to-blue-500"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            A showcase of my development work and technical capabilities
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="group bg-card border-border hover:bg-card/80 transition-smooth hover-glow cursor-pointer overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-6">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <project.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-2 py-1 bg-secondary text-xs rounded-md text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Button variant="glow" size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </Button>
                  <Button variant="outline" size="sm">
                    <Github className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;