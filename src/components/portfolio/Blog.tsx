import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Calendar, Clock, ArrowRight, Tag, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
}

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Intersection observer for animation
  const { ref: blogRef, inView: blogIsVisible } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Sample blog posts data
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'Modern React Development Practices in 2023',
      excerpt: 'Exploring the latest React patterns, hooks, and best practices for building scalable applications.',
      date: 'Oct 15, 2023',
      readTime: '5 min read',
      category: 'React',
      image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=2070&auto=format&fit=crop',
      tags: ['React', 'JavaScript', 'Web Development']
    },
    {
      id: 2,
      title: 'Building Responsive UIs with Tailwind CSS',
      excerpt: 'Learn how to create beautiful, responsive user interfaces using Tailwind CSS utility classes.',
      date: 'Sep 28, 2023',
      readTime: '4 min read',
      category: 'CSS',
      image: 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?q=80&w=2069&auto=format&fit=crop',
      tags: ['CSS', 'Tailwind', 'UI Design']
    },
    {
      id: 3,
      title: 'TypeScript Tips for Better Code Quality',
      excerpt: 'Discover advanced TypeScript techniques to improve your code quality and developer experience.',
      date: 'Aug 12, 2023',
      readTime: '6 min read',
      category: 'TypeScript',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop',
      tags: ['TypeScript', 'JavaScript', 'Code Quality']
    },
    {
      id: 4,
      title: 'Optimizing API Performance with Node.js',
      excerpt: 'Learn strategies for building high-performance APIs with Node.js and Express.',
      date: 'Jul 05, 2023',
      readTime: '7 min read',
      category: 'Backend',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop',
      tags: ['Node.js', 'API', 'Performance']
    },
  ];

  // Get unique categories
  const categories = ['All', ...new Set(blogPosts.map(post => post.category))];

  // Filter posts based on search query and active category
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <section ref={blogRef} className="py-20 px-4 md:px-8 lg:px-16 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto relative z-10">
        {/* Section header with animation */}
        <div className={`text-center mb-16 transition-all duration-1000 ${blogIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Latest Insights</h2>
          <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-6">
            My Blog
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Sharing my thoughts, experiences, and knowledge about web development, design, and technology.
          </p>
        </div>

        {/* Search and filter */}
        <div className={`mb-12 transition-all duration-1000 delay-300 ${blogIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
            {/* Search input */}
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-5 h-5 text-muted-foreground" />
              </div>
              <input
                type="text"
                className="w-full pl-10 pr-4 py-3 bg-card/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category 
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' 
                    : 'bg-card/50 text-muted-foreground hover:bg-card hover:text-foreground'}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <div 
              key={post.id}
              className={`group bg-card/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 relative ${blogIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Card glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700"></div>
              
              <div className="relative z-10">
                {/* Image */}
                <div className="h-48 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category tag */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {post.category}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h4 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h4>
                  
                  {/* Excerpt */}
                  <p className="text-muted-foreground mb-4">
                    {post.excerpt}
                  </p>
                  
                  {/* Meta info */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-5">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs px-2 py-1 bg-background/80 rounded-md border border-border/50"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Read more button */}
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary font-medium group-hover:underline flex items-center gap-1"
                  >
                    Read more <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div className={`mt-12 text-center transition-all duration-1000 delay-700 ${blogIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Button 
            variant="glow" 
            size="lg" 
            className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg hover:shadow-primary/20"
          >
            View All Posts
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Blog;