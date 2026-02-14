import { Link } from 'react-router';
import { ArrowRight, Award, Users, Lightbulb } from 'lucide-react';
import { AnimatedButton } from '../components/AnimatedButton';
import { ProjectCard } from '../components/ProjectCard';
import { BlogCard } from '../components/BlogCard';
import { projects } from '../../data/projects';
import { blogPosts } from '../../data/blog';

export default function Home() {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const featuredBlogs = blogPosts.filter(b => b.featured).slice(0, 3);

  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Crafting Spaces,
            <br />
            <span className="text-[#9CC9E3]">Defining Excellence</span>
          </h1>
          <p className="text-xl text-white/70 mb-8 leading-relaxed">
            We transform visionary concepts into architectural masterpieces that stand the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects">
              <AnimatedButton>View Our Work</AnimatedButton>
            </Link>
            <Link to="/contact">
              <AnimatedButton>Get In Touch</AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <Award className="w-12 h-12 mx-auto mb-4 text-[#D0BB57]" />
              <h3 className="text-4xl font-bold text-white mb-2">50+</h3>
              <p className="text-white/70">Awards Won</p>
            </div>
            <div className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <Users className="w-12 h-12 mx-auto mb-4 text-[#D0BB57]" />
              <h3 className="text-4xl font-bold text-white mb-2">200+</h3>
              <p className="text-white/70">Projects Completed</p>
            </div>
            <div className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <Lightbulb className="w-12 h-12 mx-auto mb-4 text-[#D0BB57]" />
              <h3 className="text-4xl font-bold text-white mb-2">25+</h3>
              <p className="text-white/70">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">Featured Projects</h2>
              <p className="text-white/70">Discover our most remarkable architectural achievements</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center text-[#9CC9E3] hover:text-[#D0BB57] transition-colors">
              View All <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/projects">
              <AnimatedButton>View All Projects</AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 px-6 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Our Philosophy</h2>
              <p className="text-white/70 mb-4 leading-relaxed">
                At KPCONSTRUCTION, we believe architecture is more than buildings—it's about creating experiences, 
                shaping communities, and leaving a lasting legacy.
              </p>
              <p className="text-white/70 mb-6 leading-relaxed">
                Our multidisciplinary team combines cutting-edge technology with timeless design principles 
                to deliver spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <Link to="/about">
                <AnimatedButton>Learn More About Us</AnimatedButton>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&q=80" 
                alt="Architecture 1" 
                className="w-full h-64 object-cover rounded-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&q=80" 
                alt="Architecture 2" 
                className="w-full h-64 object-cover rounded-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">Latest Insights</h2>
              <p className="text-white/70">Thoughts on architecture, design, and innovation</p>
            </div>
            <Link to="/blog" className="hidden md:flex items-center text-[#9CC9E3] hover:text-[#D0BB57] transition-colors">
              View All <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {featuredBlogs.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/blog">
              <AnimatedButton>View All Posts</AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Build Your Vision?
          </h2>
          <p className="text-xl text-white/70 mb-8">
            Let's collaborate to create something extraordinary together.
          </p>
          <Link to="/contact">
            <AnimatedButton>Start Your Project</AnimatedButton>
          </Link>
        </div>
      </section>
    </div>
  );
}