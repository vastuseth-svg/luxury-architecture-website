import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { AnimatedButton } from '../components/AnimatedButton';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="relative z-10 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Get In Touch</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Let's discuss how we can bring your architectural vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Send Us a Message</h2>
            
            {submitted ? (
              <div className="bg-[#9CC9E3]/20 border border-[#9CC9E3] rounded-lg p-6 text-center">
                <Send className="w-12 h-12 text-[#9CC9E3] mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Thank You!</h3>
                <p className="text-white/70">
                  Your message has been sent successfully. We'll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-white/70 mb-2 text-sm">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#9CC9E3] transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white/70 mb-2 text-sm">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#9CC9E3] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white/70 mb-2 text-sm">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#9CC9E3] transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-white/70 mb-2 text-sm">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#9CC9E3] transition-colors"
                  >
                    <option value="" className="bg-[#171717]">Select project type</option>
                    <option value="residential" className="bg-[#171717]">Residential</option>
                    <option value="commercial" className="bg-[#171717]">Commercial</option>
                    <option value="cultural" className="bg-[#171717]">Cultural</option>
                    <option value="hospitality" className="bg-[#171717]">Hospitality</option>
                    <option value="consultation" className="bg-[#171717]">Consultation</option>
                    <option value="other" className="bg-[#171717]">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-white/70 mb-2 text-sm">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#9CC9E3] transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <AnimatedButton type="submit" className="w-full">
                  Send Message
                </AnimatedButton>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Contact Information</h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Have a question or ready to start your project? Reach out to us through any of 
                the channels below. Our team is here to help bring your vision to life.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                <MapPin className="w-6 h-6 text-[#9CC9E3] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">Office Address</h3>
                  <p className="text-white/70">
                    123 Architecture Avenue<br />
                    New York, NY 10001<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                <Phone className="w-6 h-6 text-[#9CC9E3] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">Phone</h3>
                  <p className="text-white/70">
                    +1 (555) 123-4567<br />
                    Mon - Fri, 9:00 AM - 6:00 PM EST
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                <Mail className="w-6 h-6 text-[#9CC9E3] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">Email</h3>
                  <p className="text-white/70">
                    info@KPCONSTRUCTION.com<br />
                    careers@KPCONSTRUCTION.com
                  </p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="h-64 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80" 
                alt="Office Location Map" 
                className="w-full h-full object-cover opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h3>
          <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">
            Schedule a consultation with our team to discuss your project in detail. 
            We'll walk you through our process and provide insights on how we can bring your vision to reality.
          </p>
        </div>
      </div>
    </div>
  );
}
