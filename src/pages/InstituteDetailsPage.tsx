import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/common/Modal';
import { InstituteCard } from '../components/common/InstituteCard';
import { SCHOLARSHIPS } from '../data/mockData';
import { 
  Star, MapPin, Building2, Globe, Phone, Mail, Calendar, Award, 
  Bookmark, Scale, CheckCircle2, ChevronRight, Download, Send, 
  MessageSquare, User, BookOpen, DollarSign, Home, Briefcase, HelpCircle, ArrowLeft, Plus, AlertCircle
} from 'lucide-react';

export const InstituteDetailsPage: React.FC = () => {
  const { routeParams, institutes, reviews, isSaved, toggleSaveInstitute, isCompared, toggleCompareInstitute, addReview, navigateTo } = useApp();

  const instituteId = routeParams.id || 'inst-1';
  const institute = institutes.find(i => i.id === instituteId) || institutes[0];

  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'fees' | 'scholarships' | 'admission' | 'facilities' | 'placements' | 'reviews' | 'location' | 'faqs'>('overview');

  // Contact / Inquiry Modal
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', phone: '', email: '', courseInterest: '', message: '' });

  // Write Review Modal
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ studentName: '', rating: 5, course: '', reviewText: '' });

  const saved = isSaved(institute.id);
  const compared = isCompared(institute.id);

  const instReviews = reviews.filter(r => r.instituteId === institute.id);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setInquiryModalOpen(false);
      setInquiryForm({ name: '', phone: '', email: '', courseInterest: '', message: '' });
    }, 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.studentName || !newReview.reviewText) return;
    addReview({
      instituteId: institute.id,
      studentName: newReview.studentName,
      rating: newReview.rating,
      course: newReview.course || institute.popularCourses[0] || 'Undergraduate Course',
      reviewText: newReview.reviewText,
      verifiedStudent: true
    });
    setReviewModalOpen(false);
    setNewReview({ studentName: '', rating: 5, course: '', reviewText: '' });
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building2 },
    { id: 'courses', label: 'Courses & Programs', icon: BookOpen },
    { id: 'fees', label: 'Fees & Hostel', icon: DollarSign },
    { id: 'scholarships', label: 'Scholarships', icon: Award },
    { id: 'admission', label: 'Admission & Exams', icon: CheckCircle2 },
    { id: 'facilities', label: 'Facilities', icon: Home },
    { id: 'placements', label: 'Placements', icon: Briefcase },
    { id: 'reviews', label: `Reviews (${instReviews.length})`, icon: MessageSquare },
    { id: 'location', label: 'Location & Contact', icon: MapPin },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  ] as const;

  const similarInstitutes = institutes.filter(i => i.id !== institute.id && (i.state === institute.state || i.type === institute.type)).slice(0, 3);

  return (
    <div className="space-y-8 pb-16">
      
      {/* Back to Institutes bar & Demo Notice */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 space-y-3">
        <button
          onClick={() => navigateTo('/institutes')}
          className="text-xs font-bold text-[#6B746D] hover:text-[#344238] inline-flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search Results
        </button>

        {/* Demo Data Disclaimer Banner */}
        <div className="p-3.5 bg-[#EDE9DF] border border-[#D9DED5] rounded-2xl flex items-start gap-3 text-xs text-[#263129]">
          <AlertCircle className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold uppercase tracking-wide text-[11px] text-[#344238] block mb-0.5">
              Demo / Sample Institution Data Notice
            </span>
            <p className="text-[11px] text-[#6B746D] leading-relaxed">
              Information presented below is sample demonstration data compiled for student discovery in Nagaland. Please verify official admission deadlines, exact tuition fees, hosteller quotas, and phone numbers directly with the institution administration.
            </p>
          </div>
        </div>
      </div>

      {/* HEADER BANNER CARD */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg">
          
          {/* Cover Photo */}
          <div className="relative h-60 sm:h-80 w-full bg-slate-900">
            <img
              src={institute.coverImage || '/imperial.jpg'}
              alt={institute.name}
              className="w-full h-full object-cover opacity-85"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                if (institute.id === 'inst-imperial') {
                  target.src = '/imperial.jpg';
                } else {
                  target.src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80';
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent" />

            {/* Badges on Cover */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className={`px-3 py-1 text-xs font-bold rounded-xl backdrop-blur-md shadow-sm ${
                institute.type === 'Government' ? 'bg-[#344238]/90 text-white border border-[#A9B69C]/40' : 'bg-[#879A77]/90 text-white border border-[#E8EDE4]/40'
              }`}>
                {institute.type}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleCompareInstitute(institute.id)}
                  className={`p-2.5 rounded-xl backdrop-blur-md transition-all ${
                    compared ? 'bg-[#879A77] text-white shadow-md' : 'bg-slate-900/70 text-white hover:bg-slate-900'
                  }`}
                  title="Compare"
                >
                  <Scale className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleSaveInstitute(institute.id)}
                  className={`p-2.5 rounded-xl backdrop-blur-md transition-all ${
                    saved ? 'bg-[#C6A15B] text-white shadow-md' : 'bg-slate-900/70 text-white hover:bg-slate-900'
                  }`}
                  title="Save"
                >
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
                </button>
              </div>
            </div>

            {/* Title & Info over cover bottom */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
              <div className="flex items-center gap-4">
                <img
                  src={institute.logo || '/imperial.jpg'}
                  alt={institute.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover bg-white p-1 border border-white/50 shadow-xl shrink-0"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    if (institute.id === 'inst-imperial') {
                      target.src = '/imperial.jpg';
                    } else {
                      target.src = 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=150&auto=format&fit=crop&q=80';
                    }
                  }}
                />
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#E8EDE4] font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{institute.location}</span>
                    <span>•</span>
                    <span>Estd. {institute.establishedYear}</span>
                  </div>
                  <h1 className="text-xl sm:text-3xl font-extrabold font-sans leading-tight">
                    {institute.name}
                  </h1>
                  <p className="text-xs text-slate-300 font-medium mt-1 line-clamp-1">
                    {institute.accreditation}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 shrink-0">
                <Star className="w-4 h-4 text-[#C6A15B] fill-[#C6A15B]" />
                <span className="text-base font-bold text-white">{institute.rating}</span>
                <span className="text-xs text-slate-300">({institute.reviewCount} reviews)</span>
              </div>
            </div>

          </div>

          {/* Action Toolbar */}
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg">
                Mode: <strong className="text-[#344238]">{institute.studyMode}</strong>
              </span>
              <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg">
                Hostel: <strong className="text-emerald-600">{institute.hostelAvailable ? 'Available' : 'No Hostel'}</strong>
              </span>
              <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg">
                Avg Placement: <strong className="text-slate-900">{institute.placement?.avgPackage || 'N/A'}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={institute.website}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 bg-white border border-slate-300 rounded-xl transition-all flex items-center gap-1.5"
              >
                <Globe className="w-4 h-4 text-slate-500" />
                <span>Official Site</span>
              </a>

              <button
                onClick={() => setInquiryModalOpen(true)}
                className="px-5 py-2 text-xs font-bold text-white bg-[#879A77] hover:bg-[#344238] rounded-xl shadow-xs transition-all flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Contact / Get Brochure</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* STICKY TAB NAVIGATION */}
      <div className="sticky top-16 z-30 bg-white border-y border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#344238] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* TAB CONTENT SECTIONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-3">About {institute.name}</h3>
                <p className="text-sm text-slate-700 leading-relaxed font-normal">
                  {institute.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Established</span>
                  <p className="text-base font-bold text-slate-900 font-sans">{institute.establishedYear}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Accreditation</span>
                  <p className="text-base font-bold text-slate-900 font-sans">{institute.accreditation}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Tuition Range</span>
                  <p className="text-base font-bold text-[#344238] font-sans">
                    ₹{(institute.minFees ? (institute.minFees / 1000).toFixed(0) : '0')}k - ₹{(institute.maxFees ? (institute.maxFees / 100000).toFixed(1) : '0')}L / yr
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500">Placement Rate</span>
                  <p className="text-base font-bold text-emerald-600 font-sans">{institute.placement?.placementRate ?? 0}%</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h4 className="text-sm font-bold text-slate-900 font-sans">Popular Offered Courses</h4>
                <div className="flex flex-wrap gap-2">
                  {(institute.popularCourses || []).map((c, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-semibold bg-[#E8EDE4] text-[#344238] rounded-lg">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COURSES & PROGRAMS */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">Offered Academic Programs</h3>
                <p className="text-xs text-slate-500">Detailed list of degree courses, seats, duration, and tuition fee structure.</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 uppercase font-bold border-b border-slate-200">
                      <th className="p-3.5">Course Name</th>
                      <th className="p-3.5">Level</th>
                      <th className="p-3.5">Duration</th>
                      <th className="p-3.5">Annual Fee</th>
                      <th className="p-3.5">Seats</th>
                      <th className="p-3.5">Eligibility</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(institute.coursesList || []).map(course => (
                      <tr key={course.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3.5 font-bold text-slate-900">{course.name}</td>
                        <td className="p-3.5 font-semibold text-slate-600">{course.degreeLevel}</td>
                        <td className="p-3.5 font-medium text-slate-600">{course.duration}</td>
                        <td className="p-3.5 font-bold text-[#344238]">₹{course.annualFee?.toLocaleString('en-IN') || 0}</td>
                        <td className="p-3.5 font-medium text-slate-700">{course.seats} Seats</td>
                        <td className="p-3.5 text-slate-600 text-[11px] max-w-xs">{course.eligibility}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: FEES & HOSTEL */}
          {activeTab === 'fees' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">Fees & Hostel Accommodation</h3>
                <p className="text-xs text-slate-500">Fee ranges and residential hostel availability.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                  <h4 className="text-sm font-bold text-slate-900 font-sans flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[#879A77]" />
                    Academic Tuition Fees
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600">Minimum Annual Course Fee</span>
                      <span className="font-bold text-slate-900">₹{institute.minFees.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600">Maximum Annual Course Fee</span>
                      <span className="font-bold text-slate-900">₹{institute.maxFees.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-600">Financial Aid / Scholarships</span>
                      <span className="font-bold text-emerald-600">MCM / State Scholarships</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                  <h4 className="text-sm font-bold text-slate-900 font-sans flex items-center gap-2">
                    <Home className="w-4 h-4 text-[#879A77]" />
                    Hostel Facilities
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {institute.hostelAvailable
                      ? `Residential campus housing is available for both male and female outstation students.`
                      : `Day-scholar campus without internal residential hostels.`}
                  </p>
                  {institute.hostelAvailable && (
                    <div className="pt-2 text-xs">
                      <span className="text-slate-500">Approx. Annual Hostel Fee:</span>
                      <p className="text-base font-bold text-slate-900 font-sans">
                        ₹{institute.hostelFee ? institute.hostelFee.toLocaleString('en-IN') : '25,000'} / year (Inc. Mess)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3.5: SCHOLARSHIPS */}
          {activeTab === 'scholarships' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#263129] font-sans mb-1">Scholarships & Financial Assistance</h3>
                <p className="text-xs text-[#6B746D]">Key State and Central scholarship schemes available for eligible students at {institute.name}.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(institute.scholarships && institute.scholarships.length > 0 ? institute.scholarships : SCHOLARSHIPS).map((sch, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-[#F7F5EF] border border-[#EDE9DF] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#263129] font-sans">{sch.name}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E8EDE4] text-[#344238] font-bold text-[10px]">
                        {sch.provider}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#879A77]">{sch.amount}</p>
                    <p className="text-[11px] text-slate-600 leading-relaxed"><span className="font-semibold text-slate-800">Eligibility:</span> {sch.eligibility}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'admission' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">Admission Process & Eligibility</h3>
                <p className="text-xs text-slate-500">Key steps to secure admission and entrance examination requirements.</p>
              </div>

              <div className="space-y-4">
                <div className="p-5 bg-[#E8EDE4]/60 rounded-2xl border border-[#A9B69C]/40 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#263129]">Eligibility Guidelines</h4>
                  <p className="text-xs text-[#263129] leading-relaxed">
                    {institute.eligibilityOverview}
                  </p>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">Admission Process</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {institute.admissionProcess}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Accepted Entrance Exams</h4>
                  <div className="flex flex-wrap gap-2">
                    {(institute.entranceExams || []).map((exam, i) => (
                      <span key={i} className="px-3 py-1.5 text-xs font-bold bg-slate-900 text-white rounded-xl">
                        {exam}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: FACILITIES */}
          {activeTab === 'facilities' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">Campus Infrastructure & Facilities</h3>
                <p className="text-xs text-slate-500">Modern resources available for student learning and recreational development.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {(institute.facilities || []).map((fac, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#879A77] shrink-0" />
                    <span className="text-xs font-bold text-slate-800">{fac}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: PLACEMENTS */}
          {activeTab === 'placements' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">Career & Placement Records</h3>
                <p className="text-xs text-slate-500">Recent campus recruitment performance and top hiring partners.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Placement Rate</span>
                  <p className="text-3xl font-extrabold text-emerald-900 font-sans mt-1">{institute.placement?.placementRate ?? 0}%</p>
                </div>
                <div className="p-5 bg-[#E8EDE4] rounded-2xl border border-[#A9B69C]/40 text-center">
                  <span className="text-[10px] font-bold text-[#344238] uppercase tracking-wider">Average Package</span>
                  <p className="text-3xl font-extrabold text-[#263129] font-sans mt-1">{institute.placement?.avgPackage || 'N/A'}</p>
                </div>
                <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                  <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Highest Package</span>
                  <p className="text-3xl font-extrabold text-amber-900 font-sans mt-1">{institute.placement?.highestPackage || 'N/A'}</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Top Recruiters</h4>
                <div className="flex flex-wrap gap-2">
                  {(institute.placement?.topRecruiters || []).map((company, i) => (
                    <span key={i} className="px-3 py-1.5 text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 rounded-xl">
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-sans">Student Reviews & Feedback</h3>
                  <p className="text-xs text-slate-500">Read verified experiences from current and past students.</p>
                </div>
                <button
                  onClick={() => setReviewModalOpen(true)}
                  className="px-4 py-2 bg-[#879A77] hover:bg-[#344238] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Write a Review</span>
                </button>
              </div>

              {instReviews.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-slate-200">
                  <p className="text-xs text-slate-500">No reviews yet for this institute. Be the first to share your experience!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {instReviews.map(rev => (
                    <div key={rev.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={rev.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                            alt={rev.studentName}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <p className="text-xs font-bold text-slate-900">{rev.studentName}</p>
                            <p className="text-[10px] text-slate-500">{rev.course} • {rev.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-300'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">{rev.reviewText}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 8: LOCATION & CONTACT */}
          {activeTab === 'location' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">Campus Location & Contact</h3>
                <p className="text-xs text-slate-500">Official phone numbers, email address, and physical address.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <MapPin className="w-5 h-5 text-[#879A77] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Campus Address</span>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{institute.location}</p>
                      <p className="text-xs text-slate-500">{institute.city}, {institute.state}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <Phone className="w-5 h-5 text-[#879A77] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Phone Number</span>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{institute.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <Mail className="w-5 h-5 text-[#879A77] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Email Address</span>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{institute.email}</p>
                    </div>
                  </div>
                </div>

                {/* Map Preview Card Placeholder */}
                <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200 flex flex-col items-center justify-center text-center space-y-3 min-h-[220px]">
                  <MapPin className="w-10 h-10 text-[#879A77]" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">{institute.name}</p>
                    <p className="text-[11px] text-slate-500">{institute.coordinates.lat}° N, {institute.coordinates.lng}° E</p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(institute.name + ' ' + institute.location)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-[#879A77] text-white font-bold text-xs rounded-xl hover:bg-[#344238] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Open in Google Maps</span>
                    <Globe className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: FAQS */}
          {activeTab === 'faqs' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">Frequently Asked Questions</h3>
                <p className="text-xs text-slate-500">Common queries regarding admissions, hostels, and academic environment.</p>
              </div>

              <div className="space-y-3">
                {institute.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <p className="text-xs font-bold text-slate-900 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#879A77] shrink-0" />
                      {faq.question}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed pl-6">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* SIMILAR INSTITUTES RECOMMENDATIONS */}
      {similarInstitutes.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 pt-4">
          <h3 className="text-lg font-bold text-slate-900 font-sans">Similar Institutes You Might Like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarInstitutes.map(inst => (
              <InstituteCard key={inst.id} institute={inst} />
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: CONTACT / INQUIRY */}
      <Modal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        title={`Inquire / Get Brochure - ${institute.shortName || institute.name}`}
      >
        {inquirySubmitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Inquiry Sent Successfully!</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              The admissions team of {institute.name} will contact you shortly via email or phone.
            </p>
          </div>
        ) : (
          <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Full Name *</label>
              <input
                type="text"
                required
                value={inquiryForm.name}
                onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                placeholder="e.g., Tepunokcha Longkumer"
                className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={inquiryForm.phone}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  required
                  value={inquiryForm.email}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                  placeholder="student@example.com"
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Course Interested In</label>
              <select
                value={inquiryForm.courseInterest}
                onChange={(e) => setInquiryForm({ ...inquiryForm, courseInterest: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
              >
                <option value="">Select a course</option>
                {institute.popularCourses.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Message / Query</label>
              <textarea
                rows={3}
                value={inquiryForm.message}
                onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                placeholder="Ask about hostel seats, scholarships, admission dates..."
                className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-[#879A77] hover:bg-[#344238] text-white font-bold rounded-xl shadow-xs transition-colors"
            >
              Submit Inquiry & Download Brochure
            </button>
          </form>
        )}
      </Modal>

      {/* MODAL 2: WRITE REVIEW */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title={`Review ${institute.shortName || institute.name}`}
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Your Name *</label>
            <input
              type="text"
              required
              value={newReview.studentName}
              onChange={(e) => setNewReview({ ...newReview, studentName: e.target.value })}
              placeholder="e.g. Ananya Sharma"
              className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Rating (1 to 5 Stars)</label>
              <select
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
              >
                <option value={5}>5 Stars - Excellent</option>
                <option value={4}>4 Stars - Good</option>
                <option value={3}>3 Stars - Average</option>
                <option value={2}>2 Stars - Below Average</option>
                <option value={1}>1 Star - Poor</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Course Enrolled</label>
              <input
                type="text"
                value={newReview.course}
                onChange={(e) => setNewReview({ ...newReview, course: e.target.value })}
                placeholder="e.g. B.Tech Computer Science"
                className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Review Comments *</label>
            <textarea
              required
              rows={4}
              value={newReview.reviewText}
              onChange={(e) => setNewReview({ ...newReview, reviewText: e.target.value })}
              placeholder="Share your experience regarding academics, faculty, campus life, hostels, and placement support..."
              className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#879A77]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-[#879A77] hover:bg-[#344238] text-white font-bold rounded-xl shadow-xs transition-colors"
          >
            Post Review
          </button>
        </form>
      </Modal>

    </div>
  );
};
