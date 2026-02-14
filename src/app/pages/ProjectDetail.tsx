import { useParams, useNavigate } from 'react-router';
import { projects } from '../../data/projects';
import { AnimatedButton } from '../components/AnimatedButton';
import { ProjectCard } from '../components/ProjectCard';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  const project = projects.find((p) => p.id === Number(id));

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <p className="text-xl text-white/70 dark:text-white/70 light:text-black/70 mb-8">
            Project not found
          </p>
          <AnimatedButton onClick={() => navigate('/projects')}>
            Back to Projects
          </AnimatedButton>
        </div>
      </div>
    );
  }

  // Get related projects (same category, excluding current)
  const relatedProjects = projects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  // Mock gallery images
  const galleryImages = [
    project.image,
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=800&q=80',
  ];

  return (
    <div
      className={`min-h-screen transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Back Button */}
      <div className="container mx-auto px-6 pt-32 pb-8">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center gap-2 text-white/70 dark:text-white/70 light:text-black/70 
                     hover:text-[#9CC9E3] transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Projects</span>
        </button>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-6 pb-16">
        <div
          className="relative h-[60vh] rounded-2xl overflow-hidden mb-12 
                       transform transition-all duration-700"
          style={{
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717] dark:from-[#171717] light:from-white/90 to-transparent" />
        </div>

        {/* Project Info */}
        <div className="max-w-4xl mx-auto">
          <div
            className="mb-8 transition-all duration-700 delay-100"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            <span className="inline-block px-4 py-2 bg-[#9CC9E3]/20 text-[#9CC9E3] rounded-full text-sm mb-6">
              {project.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{project.title}</h1>
            
            <div className="flex flex-wrap gap-8 text-white/70 dark:text-white/70 light:text-black/70 mb-8">
              <div>
                <p className="text-sm uppercase tracking-wider mb-1">Location</p>
                <p className="text-lg">{project.location}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-wider mb-1">Year</p>
                <p className="text-lg">{project.year}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-wider mb-1">Category</p>
                <p className="text-lg">{project.category}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div
            className="mb-16 transition-all duration-700 delay-200"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            <h2 className="text-3xl font-bold mb-6">About This Project</h2>
            <p className="text-lg text-white/80 dark:text-white/80 light:text-black/80 leading-relaxed mb-6">
              {project.description}
            </p>
            <p className="text-lg text-white/80 dark:text-white/80 light:text-black/80 leading-relaxed mb-6">
              This project represents our commitment to pushing the boundaries of architectural design
              while maintaining harmony with the surrounding environment. Every detail has been carefully
              considered to create a space that is both functional and inspiring.
            </p>
            <p className="text-lg text-white/80 dark:text-white/80 light:text-black/80 leading-relaxed">
              The design process involved extensive collaboration with local communities and stakeholders,
              ensuring that the final result serves not just as a building, but as a landmark that enriches
              its context and creates lasting value for generations to come.
            </p>
          </div>

          {/* Gallery */}
          <div
            className="mb-24 transition-all duration-700 delay-300"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
            }}
          >
            <h2 className="text-3xl font-bold mb-8">Project Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {galleryImages.map((img, index) => (
                <div
                  key={index}
                  className="relative h-80 rounded-xl overflow-hidden group cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`${project.title} - Image ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              ))}
            </div>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div
              className="transition-all duration-700 delay-400"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: isVisible ? 1 : 0,
              }}
            >
              <h2 className="text-3xl font-bold mb-8">Related Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProjects.map((relatedProject) => (
                  <ProjectCard key={relatedProject.id} project={relatedProject} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
