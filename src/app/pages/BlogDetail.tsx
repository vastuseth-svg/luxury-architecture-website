import { useParams, useNavigate } from 'react-router';
import { blogPosts } from '../../data/blog';
import { BlogCard } from '../components/BlogCard';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  const post = blogPosts.find((p) => p.id === Number(id));

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <p className="text-xl text-white/70 dark:text-white/70 light:text-black/70 mb-8">
            Blog post not found
          </p>
          <button
            onClick={() => navigate('/blog')}
            className="px-6 py-3 bg-[#9CC9E3] text-white rounded-lg hover:bg-[#D0BB57] transition-colors"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  // Get related posts (same category, excluding current)
  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  // Mock article content
  const articleContent = {
    intro: `${post.excerpt} This comprehensive exploration delves deep into the core principles and practices that are reshaping our understanding of architectural excellence.`,
    sections: [
      {
        heading: 'Understanding the Fundamentals',
        content: `In today's rapidly evolving architectural landscape, it's crucial to understand the fundamental principles that guide our work. These principles serve as the foundation for creating spaces that are not only aesthetically pleasing but also functional, sustainable, and meaningful to the people who inhabit them.`,
      },
      {
        heading: 'Key Considerations',
        content: `When approaching any architectural project, several key considerations must be addressed. From site analysis and environmental impact to user experience and long-term sustainability, each factor plays a vital role in shaping the final outcome. The integration of these elements requires careful planning and thoughtful execution.`,
      },
      {
        heading: 'Innovation and Tradition',
        content: `The balance between innovation and tradition represents one of architecture's greatest challenges. While new technologies and materials offer exciting possibilities, the wisdom accumulated through centuries of building practice provides invaluable insights. The most successful projects often find ways to honor both perspectives.`,
      },
      {
        heading: 'Looking Forward',
        content: `As we look to the future of architecture, it's clear that the challenges we face—from climate change to urbanization—require bold, creative solutions. By combining cutting-edge technology with timeless design principles, we can create buildings and spaces that will serve communities for generations to come.`,
      },
    ],
    conclusion: `The journey toward architectural excellence is ongoing, requiring continuous learning, adaptation, and innovation. As professionals in this field, we have both the privilege and responsibility to shape the built environment in ways that enhance human life and protect our planet.`,
  };

  return (
    <div
      className={`min-h-screen transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Back Button */}
      <div className="container mx-auto px-6 pt-32 pb-8">
        <button
          onClick={() => navigate('/blog')}
          className="flex items-center gap-2 text-white/70 dark:text-white/70 light:text-black/70 
                     hover:text-[#9CC9E3] transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Blog</span>
        </button>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Category Badge */}
          <div
            className="mb-6 transition-all duration-700"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            <span className="inline-block px-4 py-2 bg-[#9CC9E3]/20 text-[#9CC9E3] rounded-full text-sm">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-5xl md:text-6xl font-bold mb-6 transition-all duration-700 delay-100"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            {post.title}
          </h1>

          {/* Meta Info */}
          <div
            className="flex flex-wrap gap-6 text-white/70 dark:text-white/70 light:text-black/70 mb-12 transition-all duration-700 delay-200"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Featured Image */}
          <div
            className="relative h-[60vh] rounded-2xl overflow-hidden mb-16 transition-all duration-700 delay-300"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Content */}
          <article className="prose prose-lg prose-invert dark:prose-invert light:prose-slate max-w-none">
            {/* Introduction */}
            <p
              className="text-xl leading-relaxed mb-12 text-white/90 dark:text-white/90 light:text-black/90
                         transition-all duration-700 delay-400"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: isVisible ? 1 : 0,
              }}
            >
              {articleContent.intro}
            </p>

            {/* Content Sections */}
            {articleContent.sections.map((section, index) => (
              <div
                key={index}
                className="mb-12 transition-all duration-700"
                style={{
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  opacity: isVisible ? 1 : 0,
                  transitionDelay: `${500 + index * 100}ms`,
                }}
              >
                <h2 className="text-3xl font-bold mb-4 text-white dark:text-white light:text-black">
                  {section.heading}
                </h2>
                <p className="text-lg leading-relaxed text-white/80 dark:text-white/80 light:text-black/80">
                  {section.content}
                </p>
              </div>
            ))}

            {/* Quote Block */}
            <blockquote
              className="border-l-4 border-[#9CC9E3] pl-6 py-4 my-12 italic text-xl 
                         text-white/90 dark:text-white/90 light:text-black/90
                         transition-all duration-700"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: isVisible ? 1 : 0,
                transitionDelay: '900ms',
              }}
            >
              "Architecture is not just about buildings—it's about creating environments that inspire,
              nurture, and elevate the human experience."
            </blockquote>

            {/* Conclusion */}
            <p
              className="text-lg leading-relaxed mb-16 text-white/80 dark:text-white/80 light:text-black/80
                         transition-all duration-700"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: isVisible ? 1 : 0,
                transitionDelay: '1000ms',
              }}
            >
              {articleContent.conclusion}
            </p>
          </article>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div
              className="mt-24 pt-16 border-t border-white/10 dark:border-white/10 light:border-black/10
                         transition-all duration-700"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: isVisible ? 1 : 0,
                transitionDelay: '1100ms',
              }}
            >
              <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <BlogCard key={relatedPost.id} post={relatedPost} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
