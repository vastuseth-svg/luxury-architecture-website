import { team } from '../../data/team';
import { AnimatedButton } from '../components/AnimatedButton';
import { Link } from 'react-router';
import { Target, Eye, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Target className="w-10 h-10" />,
      title: "Excellence",
      description: "We pursue perfection in every detail, ensuring the highest standards in all our work."
    },
    {
      icon: <Eye className="w-10 h-10" />,
      title: "Innovation",
      description: "Pushing boundaries with creative solutions that redefine architectural possibilities."
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Sustainability",
      description: "Committed to eco-conscious design that respects our planet and future generations."
    }
  ];

  return (
    <div className="relative z-10 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">About KPCONSTRUCTION</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Where visionary design meets architectural excellence
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Founded in 2001, KPCONSTRUCTION began with a simple yet powerful vision: to create 
              architecture that transcends time and inspires generations. What started as a small 
              studio has grown into an internationally recognized firm with a portfolio spanning 
              residential, commercial, and cultural projects.
            </p>
            <p className="text-white/70 leading-relaxed mb-4">
              Our journey has been marked by a relentless pursuit of innovation, a deep respect 
              for sustainability, and an unwavering commitment to our clients' visions. Each project 
              is an opportunity to push boundaries and redefine what's possible in architectural design.
            </p>
            <p className="text-white/70 leading-relaxed mb-6">
              Today, we're proud to have completed over 200 projects, won 50+ international awards, 
              and built lasting relationships with clients who trust us to bring their boldest ideas to life.
            </p>
            <Link to="/contact">
              <AnimatedButton>Work With Us</AnimatedButton>
            </Link>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80" 
              alt="Modern Architecture" 
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 text-center hover:border-[#9CC9E3]/50 transition-all duration-300"
              >
                <div className="text-[#9CC9E3] flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-2xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-white/70 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Meet Our Team</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              A diverse group of talented professionals united by passion for architecture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden hover:border-[#9CC9E3]/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className="h-80 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                  <p className="text-[#9CC9E3] text-sm mb-3">{member.role}</p>
                  <p className="text-white/70 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Awards & Recognition</h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            Our commitment to excellence has been recognized by leading industry organizations worldwide. 
            We're honored to have received numerous accolades for our innovative designs and sustainable practices.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#D0BB57] mb-2">AIA</div>
              <p className="text-white/70 text-sm">Excellence Awards</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#D0BB57] mb-2">LEED</div>
              <p className="text-white/70 text-sm">Platinum Certified</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#D0BB57] mb-2">Architizer</div>
              <p className="text-white/70 text-sm">A+ Awards</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#D0BB57] mb-2">World</div>
              <p className="text-white/70 text-sm">Design Awards</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}