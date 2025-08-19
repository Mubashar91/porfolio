import {
  Navigation,
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Services,
  Achievements,
  PortfolioStats,
  Blog,
  Newsletter,
  FAQ,
  Testimonials,
  Contact,
  Footer
} from "@/components/portfolio";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div id="hero">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="skills">
          <Skills />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="experience">
          <Experience />
        </div>

        <div id="services">
          <Services />
        </div>
        <Achievements />
        <div id="stats">
          <PortfolioStats />
        </div>
        <div id="blog">
          <Blog />
        </div>
        <div id="newsletter">
          <Newsletter />
        </div>
        <div id="faq">
          <FAQ />
        </div>
        <div id="testimonials">
          <Testimonials />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
