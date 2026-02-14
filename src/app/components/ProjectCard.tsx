import { useNavigate } from 'react-router';

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    category: string;
    location: string;
    image: string;
    year: number;
    description: string;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();
  
  return (
    <div 
      className="project-card" 
      onClick={() => navigate(`/projects/${project.id}`)}
    >
      <img src={project.image} alt={project.title} className="card-image" />
      <div className="color-overlay"></div>
      
      <div className="card-footer">
        <h3 className="card-footer-title">{project.title}</h3>
        <p className="card-footer-meta">{project.location} • {project.year}</p>
      </div>
      
      <div className="card-info">
        <span className="card-category">{project.category}</span>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-description">{project.description}</p>
      </div>
    </div>
  );
}