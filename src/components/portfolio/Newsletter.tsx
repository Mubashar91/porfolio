import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Mail, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Intersection observer for animation
  const { ref: newsletterRef, inView: newsletterIsVisible } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setEmail('');
    }, 1500);
  };

  return (
    <section 
      ref={newsletterRef} 
      className="py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-background via-background/95 to-background relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0"></div>
      
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className={`absolute w-2 h-2 rounded-full bg-primary/30 animate-float-${i % 3 === 0 ? 'slow' : i % 3 === 1 ? 'delayed' : ''}`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div 
          className={`bg-card/30 backdrop-blur-md rounded-3xl p-10 md:p-16 border border-border/50 transition-all duration-1000 relative overflow-hidden ${newsletterIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Card glow effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-30 blur-xl"></div>
          
          <div className="relative z-10">
            {/* Icon */}
            <div className="w-16 h-16 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            
            {/* Content */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-4">
                Subscribe to My Newsletter
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Stay updated with the latest articles, tutorials, and insights about web development, design trends, and technology.
              </p>
            </div>
            
            {/* Form */}
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full px-6 py-4 pr-36 bg-background/50 border border-border/50 focus:border-primary/50 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all duration-300 placeholder:text-muted-foreground/70"
                  />
                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="absolute right-1.5 top-1.5 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                        Subscribing
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Subscribe <Send className="w-4 h-4 ml-1" />
                      </span>
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-3 text-center">
                  I respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            ) : (
              <div className="text-center py-4 max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-primary mb-2">
                  <CheckCircle className="w-6 h-6" />
                  <span className="text-xl font-medium">Successfully subscribed!</span>
                </div>
                <p className="text-muted-foreground">
                  Thank you for subscribing to my newsletter. You'll receive updates on the latest content.
                </p>
                <Button 
                  variant="link" 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-primary"
                >
                  Subscribe another email
                </Button>
              </div>
            )}
            
            {/* Benefits */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Exclusive Content',
                  description: 'Get access to articles and tutorials not published elsewhere.'
                },
                {
                  title: 'First to Know',
                  description: 'Be the first to learn about new projects and technologies.'
                },
                {
                  title: 'No Spam',
                  description: 'Only valuable content, sent at most twice a month.'
                }
              ].map((benefit, index) => (
                <div 
                  key={index} 
                  className="p-6 bg-card/20 backdrop-blur-sm rounded-xl border border-border/30 hover:border-primary/20 transition-all duration-300 hover:shadow-md hover:shadow-primary/5"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;