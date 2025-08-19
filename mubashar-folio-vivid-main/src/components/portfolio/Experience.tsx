import { Card } from "@/components/ui/card";
import { Calendar, MapPin, Building } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Solvefy",
      position: "Trainee MERN Developer",
      duration: "03/2024 - 07/2024",
      location: "Lahore, Pakistan",
      type: "Internship",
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
    <section id="experience" className="py-20 px-4 bg-card/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Professional journey and key accomplishments
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-primary"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-glow z-10"></div>
                
                {/* Content card */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <Card className="p-6 bg-card border-border hover:bg-card/80 transition-smooth hover-glow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gradient">{exp.position}</h3>
                        <div className="flex items-center gap-2 text-muted-foreground mt-1">
                          <Building className="w-4 h-4" />
                          <span>{exp.company}</span>
                          <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-md">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span 
                          key={i}
                          className="px-2 py-1 bg-secondary text-xs rounded-md text-secondary-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Education section */}
        <div className="mt-16 text-center">
          <Card className="p-6 bg-card border-border inline-block animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-xl font-semibold text-gradient mb-2">Education</h3>
            <p className="text-muted-foreground">Bachelor's Degree in Information Technology</p>
            <p className="text-sm text-muted-foreground">University of Education, Lahore, Pakistan</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;