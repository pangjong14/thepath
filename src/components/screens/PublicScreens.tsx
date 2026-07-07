import React, { useState, useMemo } from 'react';
import { 
  Search, MapPin, Star, GraduationCap, Calendar, Award, BookOpen, Users, 
  ArrowRight, Heart, Share2, Filter, Sparkles, Send, Mail, Phone, Clock,
  Globe, MessageSquare, Plus, CheckCircle
} from 'lucide-react';
import { Institute, Course, Scholarship, Event, BlogPost } from '../../types';
import { mockInstitutes, mockCourses, mockScholarships, mockEvents, mockBlogs } from '../../mockData';
import { Badge, Accordion, Breadcrumbs } from '../UIElements';

interface PublicScreensProps {
  currentView: string;
  setView: (view: string) => void;
  selectedInstId: string | null;
  setSelectedInstId: (id: string | null) => void;
  selectedCourseId: string | null;
  setSelectedCourseId: (id: string | null) => void;
  onApply: (instId: string, courseId: string) => void;
  savedInstitutes: string[];
  toggleSaveInstitute: (id: string) => void;
  addToast: (message: string, type: 'success' | 'warning' | 'error' | 'info') => void;
}

export const PublicScreens: React.FC<PublicScreensProps> = ({
  currentView,
  setView,
  selectedInstId,
  setSelectedInstId,
  selectedCourseId,
  setSelectedCourseId,
  onApply,
  savedInstitutes,
  toggleSaveInstitute,
  addToast
}) => {
  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDelivery, setSelectedDelivery] = useState('All');
  
  // Form submissions
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', courseName: '' });

  const categories = ['All', 'Civil Services', 'Computer Science & IT', 'Languages', 'Aviation & Hospitality', 'Vocational Skills'];
  const instituteTypes = ['All', 'Coaching Center', 'Language School', 'Vocational'];
  const deliveryModes = ['All', 'On-Campus', 'Online', 'Hybrid'];

  // Handle Detail navigations
  const handleViewInstitute = (id: string) => {
    setSelectedInstId(id);
    setView('institute-detail');
    window.scrollTo(0, 0);
  };

  const handleViewCourse = (courseId: string, instId: string) => {
    setSelectedInstId(instId);
    setSelectedCourseId(courseId);
    setView('course-detail');
    window.scrollTo(0, 0);
  };

  // Filtered Institutes
  const filteredInstitutes = useMemo(() => {
    return mockInstitutes.filter(inst => {
      const matchesSearch = inst.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            inst.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            inst.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType = selectedType === 'All' || inst.type === selectedType;
      
      // Category filter needs to check if any course of the institute matches the category
      const matchesCategory = selectedCategory === 'All' || mockCourses.some(course => 
        course.instituteId === inst.id && course.category === selectedCategory
      );

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [searchQuery, selectedType, selectedCategory]);

  const activeInstitute = mockInstitutes.find(i => i.id === selectedInstId) || mockInstitutes[0];
  const activeCourse = mockCourses.find(c => c.id === selectedCourseId) || mockCourses[0];

  // Contact Submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }
    setContactSubmitted(true);
    addToast('Your query has been sent successfully. Our counselors will reach out soon!', 'success');
  };

  // Add Review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.comment || !newReview.courseName) {
      addToast('Please provide a course name and comment.', 'error');
      return;
    }
    
    // Push new review to the institute (mocked in-memory update)
    const reviewData = {
      id: 'rev-new-' + Date.now(),
      userName: 'Anonymous Student',
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      courseName: newReview.courseName
    };
    
    activeInstitute.reviews.unshift(reviewData);
    addToast('Thank you for your valuable feedback!', 'success');
    setNewReview({ rating: 5, comment: '', courseName: '' });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. LANDING PAGE */}
      {currentView === 'landing' && (
        <div>
          {/* Hero Banner */}
          <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white py-20 sm:py-28 px-4 sm:px-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
            <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-semibold tracking-wider uppercase mb-2 animate-pulse">
                <Sparkles className="w-3.5 h-3.5" /> Your Ultimate Career Navigator
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
                Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Coaching Centers</span> & Skill Academies in Nagaland
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
                Compare top-tier Civil Services coaching centers, technical trade schools, language institutes, and vocational academies in Kohima, Dimapur, and across Nagaland, India.
              </p>

              {/* Large Search Bar */}
              <div className="bg-white rounded-2xl p-2 shadow-2xl max-w-2xl mx-auto flex flex-col md:flex-row gap-2 border border-slate-100/10 text-slate-900">
                <div className="flex-1 flex items-center px-3 gap-2">
                  <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search courses, colleges, locations, or tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-3 text-sm focus:outline-none text-slate-800"
                  />
                </div>
                <button
                  onClick={() => { setView('explore'); }}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition shadow-md hover:shadow-blue-500/10 cursor-pointer flex items-center justify-center gap-2"
                >
                  Explore Directory <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 max-w-3xl mx-auto text-center border-t border-slate-800/60">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-bold text-blue-400">15+</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Naga Academies</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-bold text-emerald-400">100%</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Verified Curriculums</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-bold text-amber-400">50+</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">State Level Mentors</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-bold text-slate-200">92.4%</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Exam Pass Rates</p>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Categories Bento Box */}
          <section className="py-16 px-4 max-w-7xl mx-auto">
            <div className="text-center space-y-2 mb-12">
              <Badge variant="primary">Academic Categories</Badge>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Explore High-Growth Specialties</h2>
              <p className="text-slate-500 max-w-md mx-auto text-sm">Select a category below to filter popular institutes immediately.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'Civil Services', count: '2 Programs', icon: <Award className="w-5 h-5 text-blue-600" />, desc: 'NPSC & UPSC exam general prep', bg: 'bg-blue-50/50' },
                { name: 'Computer Science & IT', count: '2 Programs', icon: <Sparkles className="w-5 h-5 text-emerald-600" />, desc: 'React, coding, hardware troubleshooting', bg: 'bg-emerald-50/50' },
                { name: 'Languages', count: '1 Program', icon: <BookOpen className="w-5 h-5 text-amber-600" />, desc: 'Tenyidie and Ao dialect immersion', bg: 'bg-amber-50/50' },
                { name: 'Aviation & Hospitality', count: '1 Program', icon: <Users className="w-5 h-5 text-purple-600" />, desc: 'Cabin crew grooming & hospitality studies', bg: 'bg-purple-50/50' }
              ].map((cat, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setView('explore');
                  }}
                  className={`${cat.bg} p-6 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer group flex flex-col justify-between h-44`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mt-4 group-hover:text-blue-600 transition">{cat.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">{cat.desc}</p>
                    <span className="inline-flex items-center text-xs font-semibold text-slate-700 mt-3 gap-1">
                      {cat.count} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Popular Institutes (Carousel/Grid Cards) */}
          <section className="py-16 bg-slate-50 border-y border-slate-100 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                <div>
                  <Badge variant="secondary">Highly Rated</Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">Featured Nagaland Coaching & Skill Academies</h2>
                </div>
                <button
                  onClick={() => { setSelectedType('All'); setView('explore'); }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition cursor-pointer"
                >
                  View All Institutes <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockInstitutes.filter(i => i.featured).map((inst) => (
                  <div
                    key={inst.id}
                    className="bg-white rounded-2xl border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group overflow-hidden"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      <img
                        src={inst.banner}
                        alt={inst.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="accent">{inst.type}</Badge>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveInstitute(inst.id);
                        }}
                        className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full shadow text-slate-400 hover:text-red-500 transition cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${savedInstitutes.includes(inst.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <img
                            src={inst.logo}
                            alt={`${inst.name} Logo`}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-xl object-cover border border-slate-100 shadow-sm"
                          />
                          <div>
                            <h3 className="text-base font-bold text-slate-900">{inst.name}</h3>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              <span className="text-xs text-slate-500">{inst.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 mt-4 bg-slate-50 px-2.5 py-1.5 rounded-lg w-fit">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span className="text-xs font-bold text-slate-800">{inst.rating}</span>
                          <span className="text-[10px] text-slate-400">({inst.reviewsCount} reviews)</span>
                        </div>

                        <p className="text-xs text-slate-500 mt-3 line-clamp-2 leading-relaxed">
                          {inst.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {inst.tags.slice(0, 2).map((tag, tIdx) => (
                            <span key={tIdx} className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-slate-50 pt-4 mt-5 flex items-center justify-between">
                        <span className="text-xs text-slate-400">
                          Est. <span className="font-semibold text-slate-700">{inst.established}</span>
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleViewInstitute(inst.id)}
                            className="px-3.5 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-semibold transition cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => handleViewInstitute(inst.id)}
                            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-sm shadow-blue-500/5"
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Trending Courses Section */}
          <section className="py-16 px-4 max-w-7xl mx-auto">
            <div className="text-center space-y-2 mb-12">
              <Badge variant="accent">Hot Programs</Badge>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Trending Professional Courses</h2>
              <p className="text-slate-500 max-w-md mx-auto text-sm">Job-market mapped curricula designed to accelerate direct placements.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCourses.slice(0, 3).map((course) => {
                const inst = mockInstitutes.find(i => i.id === course.instituteId);
                return (
                  <div
                    key={course.id}
                    className="bg-white border border-slate-200/65 rounded-2xl p-5 hover:border-slate-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <Badge variant="primary">{course.level}</Badge>
                        <span className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md">
                          {course.delivery}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 mt-4 leading-snug hover:text-blue-600 transition cursor-pointer" onClick={() => handleViewCourse(course.id, course.instituteId)}>
                        {course.title}
                      </h3>
                      <p className="text-xs text-blue-600 font-medium mt-1">{inst?.name}</p>

                      <p className="text-xs text-slate-500 mt-3 line-clamp-3 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 pt-4 mt-5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase text-slate-400 tracking-wider">Tuition Fees</span>
                        <p className="text-sm font-bold text-slate-900">${course.fees.toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">total</span></p>
                      </div>
                      <button
                        onClick={() => handleViewCourse(course.id, course.instituteId)}
                        className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl transition cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Scholarships banner */}
          <section className="bg-slate-900 text-white py-16 px-6 my-12 rounded-3xl max-w-7xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-3xl space-y-6">
              <Badge variant="secondary">Financing & Fellowships</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Need Tuition Funding? Apply for verified Scholarships</h2>
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                We team up with direct institutional foundations, tech enterprises, and state boards to offer fully verified grants and waivers. Search over $2,000,000 in active funding.
              </p>
              <button
                onClick={() => setView('scholarships')}
                className="px-6 py-3 bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl text-sm transition shadow cursor-pointer inline-flex items-center gap-1.5"
              >
                Find Scholarships <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Success Stories & Testimonials */}
          <section className="py-16 max-w-7xl mx-auto px-4">
            <div className="text-center space-y-2 mb-12">
              <Badge variant="primary">Success Stories</Badge>
              <h2 className="text-3xl font-bold text-slate-900">Alumni Achievements</h2>
              <p className="text-slate-500 text-sm">See how students achieved high-paying jobs in top organizations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: 'Alex Mercer', role: 'UI/UX Lead at Stripe', text: 'I used ThePath to compare design bootcamps. The structured filter on course details helped me choose Apex. Six months later, I am heading design modules at Stripe!', img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150', school: 'Apex Design & Tech Institute' },
                { name: 'Sasha Chen', role: 'Staff ML Engineer at Google', text: 'The scholarship matching engine saved my Masters application. I received the Next-Gen fellowship, allowing me to complete my CS degree at Valenwood stress-free.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150', school: 'Valenwood University' }
              ].map((testi, idx) => (
                <div key={idx} className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm space-y-4">
                  <div className="flex gap-4 items-center">
                    <img src={testi.img} alt={testi.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-slate-900">{testi.name}</h4>
                      <p className="text-xs text-slate-400">{testi.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 italic">"{testi.text}"</p>
                  <p className="text-[10px] text-blue-600 font-semibold">{testi.school}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Partner logos */}
          <section className="py-10 bg-slate-50 border-y border-slate-100 text-center px-4">
            <p className="text-xs font-bold uppercase text-slate-400 tracking-widest mb-6">Partnering with Elite Organizations</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:opacity-75 transition-opacity">
              <span className="text-xl font-extrabold font-mono tracking-tighter text-slate-900">MICROSOFT</span>
              <span className="text-xl font-extrabold font-mono tracking-tighter text-slate-900">GOOGLE</span>
              <span className="text-xl font-extrabold font-mono tracking-tighter text-slate-900">MIT LABS</span>
              <span className="text-xl font-extrabold font-mono tracking-tighter text-slate-900">STRIPE</span>
            </div>
          </section>

          {/* Call To Action */}
          <section className="py-16 px-4 text-center max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Ready to Take Your Next Professional Leap?</h2>
            <p className="text-slate-500 text-sm max-w-lg mx-auto">
              Our academic advisors and advanced AI recommendation counselor are available 24/7 to chart your curriculum trajectory.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setView('explore')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition shadow cursor-pointer"
              >
                Browse Institutes
              </button>
              <button
                onClick={() => setView('contact')}
                className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-sm transition cursor-pointer"
              >
                Schedule Free Consultation
              </button>
            </div>
          </section>

          {/* FAQ section */}
          <section className="py-16 bg-slate-50/50 border-t border-slate-100 px-4">
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="text-center space-y-2">
                <Badge variant="primary">FAQs</Badge>
                <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-4">
                <Accordion title="How does ThePath verify academic credentials and placement rates?">
                  We check state licenses, board approvals, academic accreditations, and alumni audits periodically to ensure listed ratings, course pricing, and claims are entirely authentic.
                </Accordion>
                <Accordion title="Can I apply to multiple schools or academies simultaneously?">
                  Absolutely. Use your unified Student dashboard. Submit your academic documents once, and apply directly to 5+ universities or vocational courses instantly.
                </Accordion>
                <Accordion title="Is there an AI advisor to help match my specific skill background?">
                  Yes! Use the floating AI counselor tool in our interface to get personalized syllabus pathways mapped directly to your current resume and target budgets.
                </Accordion>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 2. EXPLORE SCREEN */}
      {currentView === 'explore' && (
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
          <div>
            <Breadcrumbs items={[{ label: 'Home', onClick: () => setView('landing') }, { label: 'Explore Directories' }]} />
            <h1 className="text-3xl font-bold text-slate-900 mt-2">Explore Educational Institutes</h1>
            <p className="text-slate-500 text-sm mt-1">Compare and apply directly to universities, language centers, coaching cells, and online bootcamps.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            {/* Filter Panel */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Filter className="w-4 h-4 text-slate-500" /> Filters
                </span>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedType('All');
                    setSearchQuery('');
                  }}
                  className="text-xs text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
                >
                  Clear All
                </button>
              </div>

              {/* Search */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Keyword Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name, location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Institute Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Institute Type</label>
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {instituteTypes.map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
                      <input
                        type="radio"
                        name="instType"
                        checked={selectedType === type}
                        onChange={() => setSelectedType(type)}
                        className="text-blue-600 focus:ring-0"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Program Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Course Category</label>
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
                      <input
                        type="radio"
                        name="courseCat"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="text-blue-600 focus:ring-0"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Board */}
            <div className="lg:col-span-3 space-y-6">
              <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-4 rounded-xl">
                <span className="text-xs font-bold text-slate-600">
                  Showing {filteredInstitutes.length} {filteredInstitutes.length === 1 ? 'Institute' : 'Institutes'} matched
                </span>
                <span className="text-xs text-slate-400">Sorting: Featured First</span>
              </div>

              {filteredInstitutes.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-base font-bold text-slate-900">No Institutes Match</h3>
                  <p className="text-xs text-slate-500 mt-1">Try resetting your filter board or expanding keyword searches.</p>
                </div>
              ) : (
                <div className="space-y-6 animate-fadeIn">
                  {filteredInstitutes.map((inst) => (
                    <div
                      key={inst.id}
                      className="bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col md:flex-row gap-5"
                    >
                      {/* Logo and Type */}
                      <div className="flex-shrink-0 flex md:flex-col items-center justify-between md:justify-center md:items-center bg-slate-50 p-4 rounded-xl border border-slate-100 w-full md:w-32 h-20 md:h-32">
                        <img
                          src={inst.logo}
                          alt={`${inst.name} Logo`}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 object-cover rounded-xl"
                        />
                        <span className="text-[10px] font-bold text-blue-600 mt-2 uppercase tracking-wider">{inst.type}</span>
                      </div>

                      {/* Info Block */}
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition cursor-pointer" onClick={() => handleViewInstitute(inst.id)}>
                              {inst.name}
                            </h3>
                            <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              <span>{inst.location}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded text-xs font-bold text-slate-800">
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            <span>{inst.rating}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {inst.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {inst.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200/40 px-2 py-0.5 rounded-md">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Program List snippet */}
                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2 mt-4">
                          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Popular Courses</span>
                          <div className="space-y-1">
                            {mockCourses.filter(c => c.instituteId === inst.id).slice(0, 2).map((course) => (
                              <div key={course.id} className="flex justify-between items-center text-xs text-slate-700">
                                <span className="hover:text-blue-600 transition cursor-pointer" onClick={() => handleViewCourse(course.id, inst.id)}>{course.title}</span>
                                <span className="font-semibold text-slate-800">${course.fees.toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Actions */}
                      <div className="flex md:flex-col justify-end md:justify-between items-center md:items-end border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 gap-3 flex-shrink-0">
                        <div className="text-right hidden md:block">
                          <span className="text-[10px] text-slate-400">Est. Fees Range</span>
                          <p className="text-xs font-bold text-slate-800">{inst.feesRange}</p>
                        </div>
                        <div className="flex md:flex-col gap-2 w-full">
                          <button
                            onClick={() => handleViewInstitute(inst.id)}
                            className="flex-1 md:w-28 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold transition cursor-pointer"
                          >
                            Profile
                          </button>
                          <button
                            onClick={() => handleViewInstitute(inst.id)}
                            className="flex-1 md:w-28 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-sm shadow-blue-500/10"
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. INSTITUTE PROFILE DETAILS SCREEN */}
      {currentView === 'institute-detail' && (
        <div className="animate-fadeIn">
          {/* Cover Banner */}
          <div className="relative h-64 md:h-80 bg-slate-950">
            <img
              src={activeInstitute.banner}
              alt={activeInstitute.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            
            <div className="absolute bottom-6 left-4 right-4 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
              <div className="flex gap-4 items-center">
                <img
                  src={activeInstitute.logo}
                  alt={`${activeInstitute.name} Logo`}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-2xl border-2 border-white/20 bg-white"
                />
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{activeInstitute.name}</h1>
                  <p className="text-slate-300 text-xs md:text-sm flex items-center gap-1.5 mt-1">
                    <MapPin className="w-4 h-4 text-slate-400" /> {activeInstitute.location}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleSaveInstitute(activeInstitute.id)}
                  className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-sm transition cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${savedInstitutes.includes(activeInstitute.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
                <button
                  onClick={() => addToast('Institute link copied to clipboard!', 'info')}
                  className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-sm transition cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Details Body */}
          <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Breadcrumbs items={[
                { label: 'Home', onClick: () => setView('landing') },
                { label: 'Explore', onClick: () => setView('explore') },
                { label: activeInstitute.name }
              ]} />

              {/* Bio block */}
              <section className="space-y-3">
                <h2 className="text-xl font-bold text-slate-900">About the Institute</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {activeInstitute.description}
                </p>
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Established</span>
                    <span className="text-sm font-bold text-slate-800">{activeInstitute.established}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Enrollment</span>
                    <span className="text-sm font-bold text-slate-800">{activeInstitute.studentsCount.toLocaleString()} Students</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Type</span>
                    <span className="text-sm font-bold text-slate-800">{activeInstitute.type}</span>
                  </div>
                </div>
              </section>

              {/* Available Courses list */}
              <section className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900">Active Academic Programs</h2>
                <div className="space-y-4">
                  {mockCourses.filter(c => c.instituteId === activeInstitute.id).map((course) => (
                    <div
                      key={course.id}
                      className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow transition-all duration-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="primary">{course.delivery}</Badge>
                          <Badge variant="neutral">{course.duration}</Badge>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 mt-2 hover:text-blue-600 cursor-pointer" onClick={() => handleViewCourse(course.id, activeInstitute.id)}>
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">{course.category} • Seats: {course.seats}</p>
                      </div>
                      <div className="flex items-center gap-4 border-t sm:border-t-0 border-slate-50 pt-3 sm:pt-0 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="text-left sm:text-right">
                          <span className="text-[10px] text-slate-400">Total Fees</span>
                          <p className="text-sm font-bold text-slate-900">${course.fees.toLocaleString()}</p>
                        </div>
                        <button
                          onClick={() => onApply(activeInstitute.id, course.id)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-sm"
                        >
                          Apply Direct
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Faculty profile board */}
              <section className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900">Elite Faculty Board</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeInstitute.faculty.map((fac) => (
                    <div key={fac.id} className="flex gap-4 p-4 border border-slate-100 rounded-2xl bg-slate-50/50">
                      <img
                        src={fac.image}
                        alt={fac.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{fac.name}</h4>
                        <p className="text-[10px] text-blue-600 font-semibold">{fac.role}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{fac.qualification}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Gallery Grid */}
              {activeInstitute.gallery.length > 0 && (
                <section className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-900">Campus Gallery</h2>
                  <div className="grid grid-cols-3 gap-2">
                    {activeInstitute.gallery.map((img, idx) => (
                      <div key={idx} className="h-28 rounded-xl overflow-hidden bg-slate-100">
                        <img src={img} alt="Campus view" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Reviews & Ratings */}
              <section className="space-y-6">
                <h2 className="text-xl font-bold text-slate-900">Reviews & Student Experiences</h2>
                
                {/* Review writing form */}
                <form onSubmit={handleAddReview} className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 space-y-4">
                  <span className="text-xs font-bold text-slate-800">Share Your Experience</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 block font-semibold">Course Title</label>
                      <input
                        type="text"
                        placeholder="e.g. B.Sc. Computer Science & AI"
                        value={newReview.courseName}
                        onChange={(e) => setNewReview({ ...newReview, courseName: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 block font-semibold">Rating Score</label>
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                      >
                        {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-semibold">Review Comment</label>
                    <textarea
                      rows={3}
                      placeholder="Share detailed review about faculty, labs, curriculum, and placement support..."
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer transition shadow-sm"
                  >
                    Submit Review
                  </button>
                </form>

                <div className="space-y-4">
                  {activeInstitute.reviews.map((rev) => (
                    <div key={rev.id} className="p-5 border border-slate-100 rounded-2xl space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex gap-3 items-center">
                          <img src={rev.userAvatar} alt={rev.userName} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <h4 className="text-xs font-bold text-slate-900">{rev.userName}</h4>
                            <p className="text-[10px] text-slate-400">{rev.date} • {rev.courseName}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star key={idx} className={`w-3 h-3 ${idx < rev.rating ? 'fill-amber-500 text-amber-500' : 'text-slate-200'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed italic">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sticky contact widget */}
            <div className="space-y-6">
              <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-4 shadow-xl">
                <h3 className="text-base font-bold">Quick Admissions</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Apply through ThePath today to get free verified profile checks, dedicated counseling assistance, and fast-track admission vouchers.
                </p>
                <div className="space-y-2 text-xs pt-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>Fall Intake Closes September 30th</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>$1,500 Direct Apply Waiver Applied</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const firstCourse = mockCourses.find(c => c.instituteId === activeInstitute.id);
                    if (firstCourse) {
                      onApply(activeInstitute.id, firstCourse.id);
                    } else {
                      addToast('No courses available to apply directly.', 'error');
                    }
                  }}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-md shadow-blue-500/20 transition"
                >
                  Apply Online Direct
                </button>
              </div>

              {/* Location Card */}
              <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-4">
                <span className="text-xs font-bold text-slate-800">Map & Coordinates</span>
                <div className="w-full h-36 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200/50">
                  <div className="text-center space-y-1">
                    <MapPin className="w-6 h-6 text-slate-400 mx-auto" />
                    <span className="text-[10px] text-slate-500 font-mono">Kohima Coordinates: 25.6747° N, 94.1100° E</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. COURSE DETAILS SCREEN */}
      {currentView === 'course-detail' && (
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
          <Breadcrumbs items={[
            { label: 'Home', onClick: () => setView('landing') },
            { label: 'Explore', onClick: () => setView('explore') },
            { label: activeInstitute.name, onClick: () => setView('institute-detail') },
            { label: activeCourse.title }
          ]} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-8">
              {/* Header block */}
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Badge variant="primary">{activeCourse.level}</Badge>
                  <Badge variant="secondary">{activeCourse.delivery}</Badge>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{activeCourse.title}</h1>
                <p className="text-sm text-blue-600 font-semibold cursor-pointer" onClick={() => setView('institute-detail')}>
                  Offered by {activeInstitute.name}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {activeCourse.description}
                </p>
              </div>

              {/* Syllabus outline accordions */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Program Structure & Syllabus</h2>
                <div className="space-y-3">
                  <Accordion title="Module 1: Foundations & Preparatory Coding">
                    Get accustomed to programmatic algorithms, basic syntax, and collaborative version control directories (Figma / Git).
                  </Accordion>
                  <Accordion title="Module 2: Intermediate Core Deep-Dive">
                    Deep dive into data architectures, software designs, UI systems, user empathy mapping, or core translations (dependent on major).
                  </Accordion>
                  <Accordion title="Module 3: Capstone Direct Client Project">
                    Deliver a functional piece of enterprise grade software, visual platform, or localized translation logs for our network partners.
                  </Accordion>
                </div>
              </div>

              {/* Direct Admission Application Form */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Direct Admission Application</h2>
                <p className="text-xs text-slate-500">Submit your initial details to verify seat availability and schedule an introductory assessment.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-semibold uppercase">Legal First Name</label>
                    <input type="text" placeholder="Alex" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-semibold uppercase">Email Address</label>
                    <input type="email" placeholder="alex.mercer@gmail.com" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500" />
                  </div>
                </div>

                <button
                  onClick={() => onApply(activeInstitute.id, activeCourse.id)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/10 cursor-pointer transition"
                >
                  Submit Application Direct
                </button>
              </div>
            </div>

            {/* Quick Metrics Cards */}
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <span className="text-xs font-bold text-slate-800">Program Snapshot</span>
                <div className="space-y-3.5 text-xs text-slate-600 pt-2">
                  <div className="flex justify-between items-center">
                    <span>Duration</span>
                    <span className="font-semibold text-slate-900">{activeCourse.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Delivery Mode</span>
                    <span className="font-semibold text-slate-900">{activeCourse.delivery}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Total Cost</span>
                    <span className="font-semibold text-blue-600 text-sm font-mono">${activeCourse.fees.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Available Seats</span>
                    <span className="font-semibold text-slate-900">{activeCourse.seats}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. SCHOLARSHIPS DIRECTORY - REMOVED */}

      {/* 6. EVENTS SCREEN */}
      {currentView === 'events' && (
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
          <div>
            <Breadcrumbs items={[{ label: 'Home', onClick: () => setView('landing') }, { label: 'Upcoming Lectures & Events' }]} />
            <h1 className="text-3xl font-bold text-slate-900 mt-2">Academic Seminars & Open Houses</h1>
            <p className="text-slate-500 text-sm mt-1">Interact with faculty board members, participate in webinars, or visit campus critique days.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockEvents.map((evt) => (
              <div key={evt.id} className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden transition-all shadow-sm flex flex-col justify-between">
                <div className="h-44 bg-slate-100">
                  <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{evt.title}</h3>
                    <p className="text-xs text-blue-600 font-semibold mt-0.5">{evt.instituteName}</p>
                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mt-3">{evt.description}</p>
                  </div>
                  <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>{evt.date} • {evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{evt.location}</span>
                    </div>
                    <button
                      onClick={() => addToast(`Successfully registered for "${evt.title}"! Entry pass sent to email.`, 'success')}
                      className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition cursor-pointer"
                    >
                      Secure Entry Pass
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. BLOG DIRECTORY */}
      {currentView === 'blog' && (
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
          <div>
            <Breadcrumbs items={[{ label: 'Home', onClick: () => setView('landing') }, { label: 'ThePath Knowledge Hub' }]} />
            <h1 className="text-3xl font-bold text-slate-900 mt-2">Academic & Career Articles</h1>
            <p className="text-slate-500 text-sm mt-1">Get modern design career frameworks, language learning tips, and college funding analyses.</p>
          </div>

          <div className="space-y-8">
            {mockBlogs.map((post) => (
              <article key={post.id} className="bg-white border border-slate-200 hover:border-slate-300 rounded-3xl overflow-hidden transition-all shadow-sm flex flex-col md:flex-row">
                <div className="md:w-52 h-44 md:h-auto flex-shrink-0 bg-slate-100">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 space-y-4">
                  <div className="flex gap-2">
                    <Badge variant="primary">{post.category}</Badge>
                    <span className="text-xs text-slate-400">{post.readTime}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">{post.title}</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">Written by {post.author} on {post.date}</p>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{post.excerpt}</p>
                  <button
                    onClick={() => addToast('Enjoy reading! For deep academic advisory, use the floating counselor modal.', 'info')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 8. CONTACT SCREEN */}
      {currentView === 'contact' && (
        <div className="max-w-4xl mx-auto px-4 py-12 animate-fadeIn">
          <div className="text-center space-y-2 mb-12">
            <Badge variant="primary">Helpdesk & Support</Badge>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Connect with a Counselor</h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto">Get free assistance selecting the best language schools or tech courses matching your budget.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quick coordinates */}
            <div className="space-y-6">
              <div className="p-5 border border-slate-100 rounded-2xl bg-slate-50/50 space-y-4">
                <span className="text-xs font-bold text-slate-800 block">General Inquiries</span>
                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>admissions@thepath.edu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>+1 (800) 555-PATH</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>Mon - Fri, 09:00 - 18:00 EST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Form */}
            <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              {contactSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h3 className="text-lg font-bold text-slate-900">Message Transmitted!</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">Your details are queued for verification. A senior admissions assistant will contact you at <strong>{contactForm.email}</strong> within 12 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 block font-semibold">Your Full Name</label>
                      <input
                        type="text"
                        placeholder="Alex Mercer"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 block font-semibold">Your Email</label>
                      <input
                        type="email"
                        placeholder="alex@gmail.com"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-semibold">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Visa assistance for language academy"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-semibold">Your Message</label>
                    <textarea
                      rows={4}
                      placeholder="Detail your requirements, current educational qualifications, and target budgets..."
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition cursor-pointer shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5"
                  >
                    Transmit Query <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 9. ABOUT SCREEN */}
      {currentView === 'about' && (
        <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 animate-fadeIn">
          <div className="text-center space-y-3">
            <Badge variant="primary">Our Mission</Badge>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Shaping Global Education Paths</h1>
            <p className="text-slate-500 text-sm max-w-lg mx-auto">We believe every human deserves direct, transparent, and unhindered access to high-growth, career-oriented academic training.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Democratizing Admission Networks</h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Since 2022, ThePath has helped over 140,000 students locate accredited coaching clusters, certified universities, and specialized coding or culinary academies.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                By maintaining a verified database, we eliminate commission bias, enabling direct transparency on fees, real student reviews, and direct placement percentages.
              </p>
            </div>
            <div className="h-56 bg-slate-100 rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" alt="Students collaborating" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
