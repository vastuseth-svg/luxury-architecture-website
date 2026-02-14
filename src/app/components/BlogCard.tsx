import { useNavigate } from 'react-router';

interface BlogCardProps {
  post: {
    id: number;
    title: string;
    category: string;
    date: string;
    readTime: string;
    excerpt: string;
    image: string;
  };
}

export function BlogCard({ post }: BlogCardProps) {
  const navigate = useNavigate();
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div 
      className="blog-card" 
      onClick={() => navigate(`/blog/${post.id}`)}
    >
      <img src={post.image} alt={post.title} className="card-image" />
      <div className="color-overlay"></div>
      
      <div className="card-footer">
        <h3 className="card-footer-title">{post.title}</h3>
        <p className="card-footer-meta">{formatDate(post.date)} • {post.readTime}</p>
      </div>
      
      <div className="card-info">
        <span className="card-category">{post.category}</span>
        <h3 className="card-title">{post.title}</h3>
        <p className="card-description">{post.excerpt}</p>
      </div>
    </div>
  );
}