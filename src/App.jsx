import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Check, Mail, Phone, MapPin, Star, Code, Palette, Cloud, BarChart, Sparkles, Rocket, Zap, Users, Award, ChevronDown } from 'lucide-react';

const CompanyWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [activeTest, setActiveTest] = useState(0);
  const [notification, setNotification] = useState('');
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveTest((p) => (p + 1) % 3), 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setIsVisible({});
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsVisible({ show: true }), 50);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const services = [
    { 
      icon: Code, 
      title: 'Web Development', 
      desc: 'Custom web applications built with modern frameworks and best practices for scalability and performance.',
      features: ['React & Next.js', 'Responsive Design', 'API Integration', 'Performance Optimization'],
      color: 'blue'
    },
    { 
      icon: BarChart, 
      title: 'Digital Marketing', 
      desc: 'Data-driven marketing strategies that increase visibility, drive traffic, and convert leads.',
      features: ['SEO & SEM', 'Social Media Marketing', 'Content Strategy', 'Analytics & Reporting'],
      color: 'purple'
    },
    { 
      icon: Palette, 
      title: 'UI/UX Design', 
      desc: 'Beautiful, intuitive interfaces designed around your users for maximum engagement.',
      features: ['User Research', 'Wireframing & Prototyping', 'Design Systems', 'Usability Testing'],
      color: 'pink'
    },
    { 
      icon: Cloud, 
      title: 'Cloud Solutions', 
      desc: 'Secure, scalable cloud infrastructure that grows with your business needs.',
      features: ['AWS & Azure', 'DevOps & CI/CD', 'Cloud Security', '24/7 Monitoring'],
      color: 'emerald'
    }
  ];

  const testimonials = [
    { 
      name: 'Rajesh Sharma', 
      role: 'CEO, TechVista', 
      text: 'Working with TechFlow transformed our digital presence completely. We saw a 300% increase in customer engagement within the first six months. Their team is professional, responsive, and truly understands modern web development.',
      avatar: 'RS',
      company: 'TechVista'
    },
    { 
      name: 'Priya Patel', 
      role: 'Founder, InnovateIndia', 
      text: 'Exceptional work from start to finish. The TechFlow team delivered beyond our expectations and helped us launch our platform ahead of schedule. Their attention to detail and commitment to quality is unmatched.',
      avatar: 'PP',
      company: 'InnovateIndia'
    },
    { 
      name: 'Arjun Malhotra', 
      role: 'Director, GrowthHub', 
      text: 'The best technology partner we have worked with. Their strategic approach combined with technical expertise resulted in a product that our users love. Highly recommend for any serious digital project.',
      avatar: 'AM',
      company: 'GrowthHub'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setNotification('⚠️ Please fill in all fields');
      setTimeout(() => setNotification(''), 3000);
      return;
    }
    setNotification('✓ Thank you! We will get back to you within 24 hours.');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setNotification(''), 4000);
  };

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <style>{`
        @keyframes fadeInUp { 
          from { opacity: 0; transform: translateY(30px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
        @keyframes fadeIn { 
          from { opacity: 0; } 
          to { opacity: 1; } 
        }
        @keyframes slideDown {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; opacity: 0; }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-slide-down { animation: slideDown 0.3s ease-out; }
        .animate-bounce { animation: bounce 2s ease-in-out infinite; }
        
        .gradient-blue { background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); }
        .gradient-purple { background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%); }
        .gradient-pink { background: linear-gradient(135deg, #ec4899 0%, #db2777 100%); }
        .gradient-emerald { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
        
        .text-gradient-blue { background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .text-gradient-purple { background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.4);
        }
      `}</style>

      {notification && (
        <div className={`fixed top-24 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl font-medium animate-fade-in ${notification.includes('⚠️') ? 'bg-orange-500 text-white' : 'bg-green-500 text-white'}`}>
          {notification}
        </div>
      )}

      <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrollY > 20 ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 font-bold text-xl cursor-pointer hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 gradient-blue rounded-lg flex items-center justify-center text-white font-bold">T</div>
              <span>TechFlow</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              {['Home', 'Services', 'About', 'Contact'].map((name) => (
                <button
                  key={name}
                  onClick={() => setCurrentPage(name.toLowerCase())}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${currentPage === name.toLowerCase() ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  {name}
                </button>
              ))}
              <button 
                onClick={() => setCurrentPage('contact')}
                className="ml-4 px-6 py-2 btn-primary text-white text-sm font-semibold rounded-lg"
              >
                Get Started
              </button>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 pt-2 animate-slide-down">
              {['Home', 'Services', 'About', 'Contact'].map((name) => (
                <button 
                  key={name} 
                  onClick={() => { setCurrentPage(name.toLowerCase()); setMobileMenuOpen(false); }}
                  className={`block w-full text-left px-4 py-3 font-medium rounded-lg transition-all ${currentPage === name.toLowerCase() ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </nav>
      </header>

      {currentPage === 'home' && (
        <div className={isVisible.show ? 'animate-fade-in' : 'opacity-0'}>
          <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden pt-16">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
              <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
              <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
            </div>
            
            <div className="relative z-10 max-w-7xl mx-auto px-4 text-center py-20">
              <div className="animate-fade-in-up" style={{ animationDelay: '0ms' }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-8">
                  <Star size={16} className="fill-current" />
                  <span>Trusted by 500+ companies worldwide</span>
                </div>
              </div>
                
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                Build Digital Products<br />
                <span className="text-gradient-blue">Your Customers Love</span>
              </h1>
                
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                We partner with ambitious companies to create exceptional digital experiences that drive growth and delight users.
              </p>
                
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="group px-8 py-4 btn-primary text-white font-semibold rounded-xl flex items-center justify-center gap-2"
                >
                  Start Your Project
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                  
                <button 
                  onClick={() => setCurrentPage('services')}
                  className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-900 font-semibold rounded-xl hover:border-gray-300 hover:shadow-lg transition-all"
                >
                  View Our Work
                </button>
              </div>

              <div className="flex justify-center gap-8 text-sm text-gray-500 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                <div className="flex items-center gap-2">
                  <Check className="text-green-500" size={18} />
                  <span>Free consultation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="text-green-500" size={18} />
                  <span>Quick turnaround</span>
                </div>
              </div>
            </div>
          </section>

          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                {[
                  { n: '500+', l: 'Projects Delivered' },
                  { n: '98%', l: 'Client Satisfaction' },
                  { n: '50+', l: 'Expert Team' },
                  { n: '15', l: 'Countries Served' }
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl md:text-5xl font-bold text-gradient-blue mb-2">{s.n}</div>
                    <div className="text-sm text-gray-600 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-24 bg-gradient-to-b from-gray-50 to-purple-50">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-16">
                <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                  Our Services
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What We Do Best</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">End-to-end digital solutions tailored to your business goals</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {services.map((s, i) => (
                  <div key={i} className="bg-white rounded-2xl p-8 card-hover border border-gray-100">
                    <div className={`inline-flex p-3 rounded-xl gradient-${s.color} text-white mb-6`}>
                      <s.icon size={28} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{s.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{s.desc}</p>
                    
                    <div className="space-y-2">
                      {s.features.map((f, j) => (
                        <div key={j} className="flex items-center gap-2 text-gray-700">
                          <Check size={18} className="text-green-500 flex-shrink-0" />
                          <span className="text-sm">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-16">
                <div className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                  Testimonials
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
                <p className="text-xl text-gray-600">Real results from real partnerships</p>
              </div>

              <div className="relative max-w-4xl mx-auto">
                {testimonials.map((t, i) => (
                  <div 
                    key={i} 
                    className={`transition-all duration-500 ${activeTest === i ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}
                  >
                    <div className="bg-white rounded-2xl p-10 shadow-xl border border-gray-100">
                      <div className="flex mb-6">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="text-yellow-400 fill-current" size={20} />
                        ))}
                      </div>
                      <p className="text-xl text-gray-700 mb-8 leading-relaxed italic">"{t.text}"</p>
                      <div className="flex items-center">
                        <div className="w-14 h-14 gradient-blue rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                          {t.avatar}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">{t.name}</div>
                          <div className="text-sm text-gray-600">{t.role}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="flex justify-center mt-8 gap-2">
                  {testimonials.map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setActiveTest(i)}
                      className={`h-2 rounded-full transition-all ${activeTest === i ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'}`}
                      aria-label={`View testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-24 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
              <p className="text-xl mb-10 text-blue-100">Let's discuss how we can help bring your vision to life</p>
              <button 
                onClick={() => setCurrentPage('contact')}
                className="px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                Get In Touch
              </button>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'services' && (
        <div className={`pt-16 bg-white min-h-screen ${isVisible.show ? 'animate-fade-in' : 'opacity-0'}`}>
          <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                Our Expertise
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Services We Offer</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Comprehensive digital solutions to help your business thrive</p>
            </div>
          </section>

          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12">
                {services.map((s, i) => (
                  <div key={i} className="bg-white rounded-2xl p-10 card-hover border border-gray-100 shadow-lg">
                    <div className={`inline-flex p-4 rounded-xl gradient-${s.color} text-white mb-6`}>
                      <s.icon size={36} />
                    </div>
                    
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{s.title}</h3>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">{s.desc}</p>
                    
                    <ul className="space-y-3">
                      {s.features.map((f, j) => (
                        <li key={j} className="flex items-center text-gray-700">
                          <div className={`p-1 rounded-full gradient-${s.color} mr-3`}>
                            <Check size={14} className="text-white" />
                          </div>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="mt-8 px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors">
                      Learn More
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'about' && (
        <div className={`pt-16 bg-white min-h-screen ${isVisible.show ? 'animate-fade-in' : 'opacity-0'}`}>
          <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                Our Story
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">About TechFlow</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Building digital excellence since 2015</p>
            </div>
          </section>

          <section className="py-24 bg-gradient-to-b from-white to-purple-50">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-white rounded-2xl p-10 shadow-xl border border-gray-100 mb-20">
                <p className="text-xl text-gray-700 leading-relaxed mb-4">
                  TechFlow is a digital innovation agency passionate about creating exceptional web experiences. We partner with forward-thinking companies to design and build products that users love.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our team combines technical expertise with creative thinking to deliver solutions that drive real business results.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { n: '500+', l: 'Projects Completed', icon: Award },
                  { n: '98%', l: 'Client Satisfaction', icon: Star },
                  { n: '50+', l: 'Team Members', icon: Users }
                ].map((s, i) => (
                  <div key={i} className="text-center p-8 bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow">
                    <s.icon className="mx-auto mb-4 text-blue-600" size={40} />
                    <div className="text-5xl font-bold text-gradient-blue mb-2">{s.n}</div>
                    <div className="text-gray-600 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className={`pt-16 bg-white min-h-screen ${isVisible.show ? 'animate-fade-in' : 'opacity-0'}`}>
          <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                Get In Touch
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Let's Work Together</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Have a project in mind? We'd love to hear from you</p>
            </div>
          </section>

          <section className="py-24 bg-white">
            <div className="max-w-5xl mx-auto px-4">
              <div className="grid md:grid-cols-5 gap-12">
                <div className="md:col-span-3">
                  <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input 
                          type="text" 
                          name="name" 
                          value={formData.name} 
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input 
                          type="email" 
                          name="email" 
                          value={formData.email} 
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                        <textarea 
                          name="message" 
                          value={formData.message} 
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                          rows={5}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all"
                          placeholder="Tell us about your project..."
                        />
                      </div>
                      <button 
                        type="submit"
                        className="w-full btn-primary text-white py-4 rounded-lg font-semibold"
                      >
                        Send Message
                      </button>
                    </form>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                  {[
                    { icon: Mail, title: 'Email', info: 'hello@techflow.com', link: 'mailto:hello@techflow.com' },
                    { icon: Phone, title: 'Phone', info: '+91 98765 43210', link: 'tel:+919876543210' },
                    { icon: MapPin, title: 'Office', info: 'A-204, Cyber Tower\nNoida, UP 201301' }
                  ].map((c, i) => (
                    <div key={i} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="p-3 gradient-blue rounded-lg text-white">
                          <c.icon size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{c.title}</h3>
                          {c.link ? (
                            <a href={c.link} className="text-gray-600 hover:text-blue-600 transition-colors">
                              {c.info}
                            </a>
                          ) : (
                            <p className="text-gray-600 whitespace-pre-line">{c.info}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 gradient-blue rounded-lg flex items-center justify-center text-white font-bold">T</div>
                <span className="font-bold text-xl">TechFlow</span>
              </div>
              <p className="text-gray-400 leading-relaxed">Building digital experiences that matter. Trusted by companies worldwide.</p>
            </div>
            
            {[
              { title: 'Services', items: ['Web Development', 'UI/UX Design', 'Digital Marketing', 'Cloud Solutions'] },
              { title: 'Company', items: ['About Us', 'Careers', 'Case Studies', 'Blog'] },
              { title: 'Connect', items: ['Twitter', 'LinkedIn', 'Facebook', 'Instagram'] }
            ].map((section, i) => (
              <div key={i}>
                <h4 className="font-semibold mb-4 text-lg">{section.title}</h4>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j}>
                      <button className="text-gray-400 hover:text-white transition-colors text-left">
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2024 TechFlow. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-gray-400">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CompanyWebsite;