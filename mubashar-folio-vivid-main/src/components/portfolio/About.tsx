import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Code, Laptop, Users, Target } from "lucide-react";
import profilePicture from "@/assets/profile-picture.jpg";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Specialized in MERN & MEAN stack with modern frameworks"
    },
    {
      icon: Laptop,
      title: "Frontend Excellence", 
      description: "Creating responsive, user-centric web applications"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Working with cross-functional teams to deliver quality solutions"
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Focused on continuous learning and professional growth"
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Recent IT graduate with hands-on experience in modern web development
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-6 mb-8 animate-fade-in-up">
              <Avatar className="w-24 h-24 ring-4 ring-primary/20 hover:ring-primary/40 transition-all duration-500 hover:scale-105">
                <AvatarImage src={profilePicture} alt="Muhammad Mubashar Shahzad" className="object-cover" />
                <AvatarFallback className="text-xl font-bold bg-gradient-to-br from-primary to-accent text-primary-foreground">MS</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-gradient">Muhammad Mubashar Shahzad</h3>
                <p className="text-muted-foreground">MERN & MEAN Stack Developer</p>
              </div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-semibold mb-4 text-gradient">My Journey</h3>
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
            
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h4 className="text-lg font-semibold mb-3">Contact Information</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>📧 mmubasharshahzad40@gmail.com</p>
                <p>📞 0309 6403160</p>
                <p>📍 Mian Channu, Pakistan</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="p-6 bg-card border-border hover:bg-card/80 transition-smooth hover-glow cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;