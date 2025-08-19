import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Smartphone, Database, Globe, Zap, Shield } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Building responsive, interactive web applications using React, Vue.js, and modern CSS frameworks.",
      features: ["React & Vue.js", "Responsive Design", "Performance Optimization", "Modern CSS"]
    },
    {
      icon: Database,
      title: "Backend Development", 
      description: "Creating robust server-side applications with Node.js, Express, and database integration.",
      features: ["Node.js & Express", "RESTful APIs", "Database Design", "Authentication"]
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Developing cross-platform mobile applications using React Native for iOS and Android.",
      features: ["React Native", "Cross-platform", "Native Features", "App Store Deployment"]
    },
    {
      icon: Globe,
      title: "Full-Stack Solutions",
      description: "End-to-end web application development using MERN and MEAN stack technologies.",
      features: ["MERN Stack", "MEAN Stack", "Complete Solutions", "Scalable Architecture"]
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Optimizing applications for speed, SEO, and user experience across all devices.",
      features: ["Code Splitting", "SEO Optimization", "Core Web Vitals", "Browser Compatibility"]
    },
    {
      icon: Shield,
      title: "Security Implementation",
      description: "Implementing secure authentication systems and protecting applications from vulnerabilities.",
      features: ["JWT Authentication", "Role-based Access", "Data Encryption", "Security Audits"]
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Services I Offer</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive web development services to bring your ideas to life with modern technologies and best practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.title}
                className="group hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-fade-in-up border-border/50 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors w-fit">
                    <IconComponent className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div 
                        key={feature}
                        className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors"
                        style={{ animationDelay: `${(index * 0.1) + (featureIndex * 0.05)}s` }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3 opacity-60 group-hover:opacity-100 transition-opacity"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;