import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Award, Target, Users, Code, Briefcase } from "lucide-react";

const Achievements = () => {
  const stats = [
    {
      icon: Code,
      number: "15+",
      label: "Projects Completed",
      description: "Successfully delivered projects"
    },
    {
      icon: Users,
      number: "100%",
      label: "Client Satisfaction",
      description: "Positive feedback from all clients"
    },
    {
      icon: Briefcase,
      number: "2+",
      label: "Years Experience",
      description: "In web development"
    },
    {
      icon: Target,
      number: "95%",
      label: "On-Time Delivery",
      description: "Projects completed on schedule"
    }
  ];

  const achievements = [
    {
      icon: Trophy,
      title: "Top Performer",
      description: "Recognized as top performer during internship at Solvefy",
      year: "2024"
    },
    {
      icon: Award,
      title: "Academic Excellence", 
      description: "Bachelor's Degree in IT with distinction",
      year: "2024"
    },
    {
      icon: Code,
      title: "Full-Stack Developer",
      description: "Successfully transitioned from frontend to full-stack development",
      year: "2024"
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Achievements & Stats</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Key milestones and statistics that showcase my growth and impact as a developer.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card 
                key={stat.label}
                className="text-center group hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors w-fit">
                    <IconComponent className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    {stat.number}
                  </div>
                  <div className="font-semibold text-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <Card 
                key={achievement.title}
                className="group hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${(index + 4) * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors w-fit">
                    <IconComponent className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-sm text-primary font-semibold mb-2">
                    {achievement.year}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;