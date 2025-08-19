import { useInView } from 'react-intersection-observer';
import { Code, Users, Briefcase, Award, Clock } from 'lucide-react';

interface StatItem {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}

const PortfolioStats = () => {
  // Intersection observer for animation
  const { ref: statsRef, inView: statsIsVisible } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Sample stats data
  const statsData: StatItem[] = [
    {
      icon: <Code className="w-8 h-8" />,
      value: '150,000+',
      label: 'Lines of Code',
      color: 'from-blue-500/20 to-blue-600/20 text-blue-500'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      value: '45+',
      label: 'Projects Completed',
      color: 'from-purple-500/20 to-purple-600/20 text-purple-500'
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: '30+',
      label: 'Happy Clients',
      color: 'from-green-500/20 to-green-600/20 text-green-500'
    },
    {
      icon: <Award className="w-8 h-8" />,
      value: '12',
      label: 'Awards Received',
      color: 'from-amber-500/20 to-amber-600/20 text-amber-500'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      value: '5+',
      label: 'Years Experience',
      color: 'from-red-500/20 to-red-600/20 text-red-500'
    },
  ];

  return (
    <section ref={statsRef} className="py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-background via-background/95 to-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0"></div>
      
      <div className="container mx-auto relative z-10">
        {/* Section header with animation */}
        <div className={`text-center mb-16 transition-all duration-1000 ${statsIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">By The Numbers</h2>
          <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-6">
            Portfolio Statistics
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A quantitative overview of my professional achievements and experience.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {statsData.map((stat, index) => (
            <div 
              key={index}
              className={`transition-all duration-1000 ${statsIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5 h-full group relative overflow-hidden">
                {/* Card glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  {/* Icon */}
                  <div className={`p-4 rounded-full bg-gradient-to-br ${stat.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {stat.icon}
                  </div>
                  
                  {/* Value */}
                  <h4 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {stat.value}
                  </h4>
                  
                  {/* Label */}
                  <p className="text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${statsIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-lg text-muted-foreground">
            These numbers represent my journey as a developer and my commitment to delivering high-quality solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PortfolioStats;