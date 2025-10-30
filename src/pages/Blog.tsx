import React, { useState, useMemo } from 'react';
import { Calendar, Clock, ArrowRight, Search, Filter, Tag } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { 
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const postsPerPage = 6;

  const posts = [
    {
      id: 1,
      title: "How to Outsmart AI-Based Impersonation Attacks",
      excerpt: "As deepfake technology becomes more sophisticated, learn advanced techniques to detect and defend against AI-powered impersonation attempts targeting high-profile individuals.",
      content: "In today's digital landscape, AI-powered impersonation attacks have become increasingly sophisticated...",
      category: "AI Security",
      tags: ["#AI Scams", "#Deepfakes", "#Identity"],
      date: "Dec 15, 2024",
      readTime: "8 min",
      featured: true,
      author: "Nilisha Wandile"
    },
    {
      id: 2,
      title: "Digital Minimalism for High-Profile Professionals",
      excerpt: "Discover how to maintain your digital presence while minimizing your attack surface. A strategic approach to online visibility and privacy.",
      content: "Digital minimalism isn't about going offline—it's about being strategic with your digital footprint...",
      category: "Digital Privacy",
      tags: ["#DigitalPrivacy", "#Strategy", "#Privacy"],
      date: "Dec 10, 2024",
      readTime: "6 min",
      featured: false,
      author: "Nilisha Wandile"
    },
    {
      id: 3,
      title: "5 Cyber Threats to Watch in 2025",
      excerpt: "From quantum computing risks to advanced social engineering, explore the emerging threats that will shape the cybersecurity landscape in the coming year.",
      content: "As we approach 2025, the cybersecurity landscape continues to evolve at breakneck speed...",
      category: "Threat Intelligence",
      tags: ["#Trends", "#Threats", "#2025"],
      date: "Dec 8, 2024",
      readTime: "10 min",
      featured: true,
      author: "Nilisha Wandile"
    },
    {
      id: 4,
      title: "Building Zero-Trust Architecture for Remote Teams",
      excerpt: "Implement robust security frameworks that assume no implicit trust, whether inside or outside your organization's network perimeter.",
      content: "Zero-trust architecture has moved from buzzword to business necessity...",
      category: "Architecture",
      tags: ["#ZeroTrust", "#RemoteWork", "#Security"],
      date: "Dec 5, 2024",
      readTime: "12 min",
      featured: false,
      author: "Nilisha Wandile"
    },
    {
      id: 5,
      title: "The Psychology Behind Social Engineering",
      excerpt: "Understanding the human element in cybersecurity attacks and how to build psychological resilience against manipulation tactics.",
      content: "Social engineering attacks exploit human psychology rather than technical vulnerabilities...",
      category: "Social Engineering",
      tags: ["#Psychology", "#SocialEngineering", "#Training"],
      date: "Dec 1, 2024",
      readTime: "7 min",
      featured: false,
      author: "Nilisha Wandile"
    },
    {
      id: 6,
      title: "Securing Your Digital Legacy",
      excerpt: "Comprehensive strategies for protecting your digital assets and ensuring secure inheritance of your online presence and accounts.",
      content: "Your digital legacy encompasses everything from social media accounts to cryptocurrency wallets...",
      category: "Digital Privacy",
      tags: ["#DigitalLegacy", "#Privacy", "#Planning"],
      date: "Nov 28, 2024",
      readTime: "9 min",
      featured: false,
      author: "Nilisha Wandile"
    },
    {
      id: 7,
      title: "Executive Protection in the Digital Age",
      excerpt: "Advanced cybersecurity strategies specifically designed for C-suite executives and high-profile professionals.",
      content: "Executive protection has evolved beyond physical security to encompass comprehensive digital protection...",
      category: "Executive Security",
      tags: ["#Executive", "#Protection", "#Leadership"],
      date: "Nov 25, 2024",
      readTime: "11 min",
      featured: true,
      author: "Nilisha Wandile"
    },
    {
      id: 8,
      title: "Mobile Security for Public Figures",
      excerpt: "Essential mobile security practices for individuals in the public eye, from secure communications to app vetting.",
      content: "Mobile devices are often the weakest link in a public figure's security chain...",
      category: "Mobile Security",
      tags: ["#Mobile", "#PublicFigures", "#Communication"],
      date: "Nov 22, 2024",
      readTime: "8 min",
      featured: false,
      author: "Nilisha Wandile"
    }
  ];

  const categories = ['All', 'AI Security', 'Digital Privacy', 'Threat Intelligence', 'Architecture', 'Social Engineering', 'Executive Security', 'Mobile Security'];

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  const featuredPost = posts.find(post => post.featured);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="pt-0">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background via-card/10 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h1 className="font-orbitron text-4xl md:text-6xl font-bold mb-6 text-glow">
                Digital <span className="text-accent">Intelligence</span> Hub
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Strategic insights, threat analysis, and cybersecurity wisdom from the digital frontlines
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mt-8"></div>
            </div>

            {/* Featured Post */}
            {featuredPost && (
              <div className="max-w-6xl mx-auto mb-16">
                <h2 className="font-orbitron text-2xl font-bold mb-8 text-center">Featured Insight</h2>
                <article className="group relative bg-card/30 border border-border/50 rounded-xl overflow-hidden hover:border-accent/50 transition-all duration-500 cyber-glow">
                  <div className="bg-muted/20 border-b border-border/50 p-3 font-jetbrains text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <span className="text-muted-foreground">~/featured/</span>
                      <span className="text-accent">{featuredPost.category.toLowerCase().replace(' ', '_')}.md</span>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-jetbrains rounded-full mb-4">
                      Featured
                    </div>
                    <h3 className="font-orbitron text-2xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                      {featuredPost.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{featuredPost.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{featuredPost.readTime}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span className="font-jetbrains">Read Full Article</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            )}
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 bg-card/10">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-8">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search insights..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-card/50 border border-border/50 rounded-lg focus:outline-none focus:border-accent/50 font-jetbrains text-sm"
                  />
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setCurrentPage(1);
                      }}
                      className={`px-4 py-2 rounded-full font-jetbrains text-sm transition-all duration-300 border ${
                        selectedCategory === category
                          ? 'bg-accent/20 border-accent text-accent cyber-glow'
                          : 'border-border/50 hover:border-accent/50 hover:text-accent'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {currentPosts.map((post) => (
                  <article
                    key={post.id}
                    className="group relative bg-card/30 border border-border/50 rounded-xl overflow-hidden hover:border-accent/50 transition-all duration-500 hover:cyber-glow hover:scale-105"
                  >
                    <div className="bg-muted/20 border-b border-border/50 p-3 font-jetbrains text-xs">
                      <div className="flex items-center space-x-2">
                        <div className="flex space-x-1">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <span className="text-muted-foreground">~/insights/</span>
                        <span className="text-accent">{post.category.toLowerCase().replace(' ', '_')}.md</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-jetbrains rounded-full mb-4">
                        {post.category}
                      </div>

                      <h3 className="font-orbitron text-lg font-bold mb-3 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="text-xs font-jetbrains text-secondary/80 hover:text-secondary transition-colors duration-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <span className="font-jetbrains">Read</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                          className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer hover:bg-accent/10'}
                        />
                      </PaginationItem>
                      
                      {[...Array(totalPages)].map((_, i) => (
                        <PaginationItem key={i + 1}>
                          <PaginationLink
                            onClick={() => setCurrentPage(i + 1)}
                            isActive={currentPage === i + 1}
                            className="cursor-pointer hover:bg-accent/10"
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      
                      <PaginationItem>
                        <PaginationNext 
                          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer hover:bg-accent/10'}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}

              {/* No Results */}
              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <div className="font-orbitron text-2xl font-bold mb-4 text-muted-foreground">No insights found</div>
                  <p className="text-muted-foreground mb-6">Try adjusting your search or filter criteria</p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                      setCurrentPage(1);
                    }}
                    className="px-6 py-3 bg-accent/20 border border-accent/50 rounded-lg font-jetbrains hover:bg-accent/30 transition-colors duration-300"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Blog;
