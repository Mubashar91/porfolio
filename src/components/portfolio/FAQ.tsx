import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  // Intersection observer for animation
  const { ref: faqRef, inView: faqIsVisible } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Sample FAQ data
  const faqData: FAQItem[] = [
    {
      question: 'What services do you offer?',
      answer: 'I offer a comprehensive range of web development services including frontend development with React, backend development with Node.js, full-stack solutions, mobile app development, performance optimization, and security implementation. Each service is tailored to meet your specific project requirements.'
    },
    {
      question: 'How do you approach a new project?',
      answer: 'My approach begins with understanding your business goals and requirements through detailed discussions. I then create a project roadmap, design wireframes and prototypes, develop the solution iteratively with regular feedback, perform thorough testing, and finally deploy the project with ongoing support and maintenance.'
    },
    {
      question: 'What is your typical project timeline?',
      answer: 'Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while a complex web application could take 2-6 months. I provide detailed timelines during the initial consultation and keep you updated throughout the development process with regular milestones.'
    },
    {
      question: 'Do you offer maintenance and support after project completion?',
      answer: 'Yes, I offer ongoing maintenance and support packages to ensure your website or application continues to function optimally. This includes regular updates, security patches, performance monitoring, and technical support to address any issues that may arise.'
    },
    {
      question: 'How do you handle project communication?',
      answer: 'I maintain clear and consistent communication throughout the project lifecycle. This includes regular progress updates, scheduled meetings, and a dedicated communication channel for questions and feedback. I believe transparent communication is key to successful project delivery.'
    },
    {
      question: 'What technologies do you specialize in?',
      answer: 'I specialize in modern web technologies including React, TypeScript, Node.js, Next.js, TailwindCSS, and various database solutions like MongoDB and PostgreSQL. I stay updated with the latest industry trends to deliver cutting-edge solutions that are both performant and maintainable.'
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section ref={faqRef} className="py-20 px-4 md:px-8 lg:px-16 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Section header with animation */}
        <div className={`text-center mb-16 transition-all duration-1000 ${faqIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Got Questions?</h2>
          <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-6">
            Frequently Asked Questions
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find answers to common questions about my services, process, and expertise.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div 
              key={index}
              className={`transition-all duration-1000 ${faqIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div 
                className="bg-card/30 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden group"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-6 text-left flex items-center justify-between focus:outline-none"
                  aria-expanded={activeIndex === index}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg font-medium group-hover:text-primary transition-colors duration-300">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 text-primary transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`} 
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-6 pt-0 text-muted-foreground border-t border-border/30">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${faqIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-lg text-muted-foreground mb-6">
            Still have questions? Feel free to reach out directly.
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;