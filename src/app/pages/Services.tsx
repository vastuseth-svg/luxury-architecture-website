import { Building2, Compass, Pencil, Settings, Users, Zap } from 'lucide-react';
import { AnimatedButton } from '../components/AnimatedButton';
import { Link } from 'react-router';

export default function Services() {
  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Architectural Design",
      description: "From concept to completion, we create innovative designs that balance aesthetics with functionality and sustainability."
    },
    {
      icon: <Compass className="w-12 h-12" />,
      title: "Urban Planning",
      description: "Strategic planning solutions that shape communities and create livable, sustainable urban environments."
    },
    {
      icon: <Pencil className="w-12 h-12" />,
      title: "Interior Design",
      description: "Thoughtfully designed interiors that reflect your vision while maximizing comfort and elegance."
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Project Management",
      description: "Comprehensive oversight ensuring your project stays on schedule, on budget, and exceeds expectations."
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Sustainable Design",
      description: "Eco-conscious solutions integrating green technologies and sustainable practices into every project."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Consultation",
      description: "Expert guidance and strategic advice to help you make informed decisions about your project."
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We begin by understanding your vision, requirements, and goals through in-depth consultation."
    },
    {
      step: "02",
      title: "Concept",
      description: "Our team develops initial concepts and design proposals that bring your ideas to life."
    },
    {
      step: "03",
      title: "Development",
      description: "We refine the chosen concept with detailed plans, specifications, and 3D visualizations."
    },
    {
      step: "04",
      title: "Execution",
      description: "We oversee construction ensuring quality, timeline adherence, and seamless coordination."
    }
  ];

  return (
    <div className="relative z-10 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Comprehensive architectural solutions tailored to bring your vision to reality
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:border-[#9CC9E3]/50 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="text-[#9CC9E3] mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-white/70 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Process</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              A structured approach that ensures excellence at every stage of your project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl font-bold text-[#9CC9E3]/20 mb-4">{item.step}</div>
                <h3 className="text-2xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-12 mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Why Choose KPCONSTRUCTION?</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              With over 25 years of experience, our award-winning team has delivered 200+ projects 
              across residential, commercial, and cultural sectors. We combine technical expertise 
              with creative vision to create spaces that inspire.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              Our commitment to sustainability, innovation, and client satisfaction has earned us 
              recognition as industry leaders. Every project receives our full attention and dedication.
            </p>
            <Link to="/contact">
              <AnimatedButton>Start Your Project</AnimatedButton>
            </Link>
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-12">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-white/70 italic mb-4">
                "KPCONSTRUCTION transformed our vision into reality. Their attention to detail and 
                innovative approach exceeded all expectations."
              </p>
              <p className="text-[#9CC9E3] font-semibold">— Sarah Johnson, CEO</p>
            </div>
            <div className="p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-white/70 italic mb-4">
                "Working with this team was an absolute pleasure. They delivered a stunning design 
                on time and within budget."
              </p>
              <p className="text-[#9CC9E3] font-semibold">— Michael Chen, Developer</p>
            </div>
            <div className="p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <p className="text-white/70 italic mb-4">
                "Their sustainable approach and creative solutions made our project both beautiful 
                and environmentally responsible."
              </p>
              <p className="text-[#9CC9E3] font-semibold">— Emma Williams, Homeowner</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
