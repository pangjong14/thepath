import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/common/Modal';
import { InstituteCard } from '../components/common/InstituteCard';
import { 
  Star, MapPin, Building2, Globe, Phone, Mail, 
  Bookmark, CheckCircle2, ChevronRight, Send, 
  MessageSquare, BookOpen, DollarSign, Home, ArrowLeft, Plus, AlertCircle,
  CreditCard, QrCode, ShieldCheck, Lock, Printer, Download, ChevronLeft, RefreshCw,
  Copy, Check
} from 'lucide-react';

export const InstituteDetailsPage: React.FC = () => {
  const { routeParams, institutes, reviews, isSaved, toggleSaveInstitute, isCompared, toggleCompareInstitute, addReview, navigateTo } = useApp();

  const instituteId = routeParams.id || 'inst-1';
  const institute = institutes.find(i => i.id === instituteId) || institutes[0];

  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'fees' | 'facilities' | 'reviews' | 'location'>('overview');

  // Contact / Inquiry Modal
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', phone: '', email: '', courseInterest: '', message: '' });

  // Write Review Modal
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ studentName: '', rating: 5, course: '', reviewText: '' });

  // Apply Admission Modal & Payment
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyStep, setApplyStep] = useState<'info' | 'payment' | 'success'>('info');
  const [applySubmitted, setApplySubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiSubOption, setUpiSubOption] = useState<'qr' | 'vpa'>('qr');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    upiId: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvc: '',
    bankName: 'SBI'
  });

  const receiptRef = useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleDownloadPdf = () => {
    try {
      setIsGeneratingPdf(true);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const primaryColor: [number, number, number] = [38, 49, 41]; // #263129
      const bgLight: [number, number, number] = [248, 250, 252]; // #f8fafc
      const textDark: [number, number, number] = [15, 23, 42]; // #0f172a
      const textMuted: [number, number, number] = [100, 116, 139]; // #64748b

      // Header Band
      pdf.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      pdf.rect(0, 0, 210, 32, 'F');

      // Title
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.setTextColor(255, 255, 255);
      pdf.text('NAGALAND EDUCATION PORTAL', 15, 14);

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(232, 237, 228);
      pdf.text('OFFICIAL APPLICATION & PAYMENT RECEIPT', 15, 22);

      // Status Badge
      pdf.setFillColor(16, 185, 129); // Emerald
      pdf.roundedRect(145, 10, 50, 12, 3, 3, 'F');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.setTextColor(255, 255, 255);
      pdf.text('PAID  Rs 500.00', 152, 17.5);

      // Institution Name
      let y = 44;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(14);
      pdf.setTextColor(textDark[0], textDark[1], textDark[2]);
      pdf.text(institute.name, 15, y);

      y += 6;
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
      pdf.text(`District: ${institute.district || 'Nagaland'}, India`, 15, y);

      // Divider Line
      y += 6;
      pdf.setDrawColor(226, 232, 240);
      pdf.setLineWidth(0.5);
      pdf.line(15, y, 195, y);

      // Reference IDs Box
      y += 6;
      pdf.setFillColor(bgLight[0], bgLight[1], bgLight[2]);
      pdf.roundedRect(15, y, 180, 22, 3, 3, 'F');
      pdf.setDrawColor(203, 213, 225);
      pdf.roundedRect(15, y, 180, 22, 3, 3, 'D');

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
      pdf.text('APPLICATION REF ID:', 20, y + 8);
      pdf.text('TRANSACTION ID:', 110, y + 8);

      pdf.setFontSize(11);
      pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      pdf.text(applicationId || 'APP-2026-8821', 20, y + 16);
      pdf.text(transactionId || 'TXN-9821038192', 110, y + 16);

      // Applicant Details Table
      y += 30;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(11);
      pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      pdf.text('APPLICANT & TRANSACTION DETAILS', 15, y);

      y += 4;
      pdf.line(15, y, 195, y);

      const details = [
        ['Applicant Name', applyForm.fullName || 'N/A'],
        ['Phone Number', applyForm.phone || 'N/A'],
        ['Email Address', applyForm.email || 'N/A'],
        ['Highest Qualification', applyForm.qualification || 'N/A'],
        ['Home District', applyForm.district || 'N/A'],
        ['Course / Program', applyForm.course || 'N/A'],
        ['Hostel Requirement', applyForm.hostelRequired || 'No'],
        ['Payment Mode', (paymentMethod || 'UPI').toUpperCase()],
        ['Amount Paid', 'INR 500.00 (Inclusive of processing fees)'],
        ['Date & Time', new Date().toLocaleString()],
      ];

      y += 4;
      details.forEach(([label, val], idx) => {
        if (idx % 2 === 0) {
          pdf.setFillColor(248, 250, 252);
          pdf.rect(15, y - 1, 180, 8, 'F');
        }
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(9.5);
        pdf.setTextColor(100, 116, 139);
        pdf.text(label, 20, y + 4.5);

        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(15, 23, 42);
        pdf.text(String(val), 90, y + 4.5);

        y += 8;
      });

      // Verification Footer
      y += 10;
      pdf.setFillColor(232, 237, 228);
      pdf.roundedRect(15, y, 180, 20, 3, 3, 'F');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9);
      pdf.setTextColor(38, 49, 41);
      pdf.text('VERIFIED DIGITAL RECEIPT', 20, y + 8);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(100, 116, 139);
      pdf.text('This is an official computer-generated receipt for online admission fee submission.', 20, y + 14);

      const filename = `Receipt_${applicationId || 'Application'}.pdf`;
      pdf.save(filename);
    } catch (err) {
      console.error('Failed to generate PDF receipt:', err);
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const [applyForm, setApplyForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    qualification: '12th Pass',
    percentage: '',
    course: '',
    district: 'Kohima',
    category: 'ST',
    hostelRequired: 'No',
    notes: ''
  });

  const openApplyModal = (courseName?: string) => {
    setApplyForm(prev => ({
      ...prev,
      course: courseName || institute.popularCourses[0] || (institute.coursesList && institute.coursesList[0]?.name) || ''
    }));
    setApplyStep('info');
    setIsProcessingPayment(false);
    setApplySubmitted(false);
    setApplyModalOpen(true);
  };

  const handleInfoNext = (e: React.FormEvent) => {
    e.preventDefault();
    setApplyStep('payment');
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'upi' && upiSubOption === 'qr' && !paymentForm.upiId) {
      setPaymentForm(prev => ({ ...prev, upiId: 'nagalandedu@upi' }));
    }
    setIsProcessingPayment(true);
    setTimeout(() => {
      const appRef = 'APP-2026-' + Math.floor(1000 + Math.random() * 9000);
      const txnRef = 'TXN-' + Math.floor(1000000000 + Math.random() * 9000000000);
      setApplicationId(appRef);
      setTransactionId(txnRef);
      setIsProcessingPayment(false);
      setApplyStep('success');
      setApplySubmitted(true);
    }, 1800);
  };

  const copyUpiToClipboard = () => {
    navigator.clipboard.writeText('nagalandedu@upi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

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
    { id: 'facilities', label: 'Facilities', icon: Home },
    { id: 'reviews', label: `Reviews (${instReviews.length})`, icon: MessageSquare },
    { id: 'location', label: 'Location & Contact', icon: MapPin },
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
              src={institute.coverImage || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80'}
              alt={institute.name}
              className="w-full h-full object-cover opacity-85"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80';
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
            </div>

            {/* Title & Info over cover bottom */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
              <div className="flex items-center gap-4">
                <img
                  src={institute.logo || 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=150&auto=format&fit=crop&q=80'}
                  alt={institute.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover bg-white p-1 border border-white/50 shadow-xl shrink-0"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=150&auto=format&fit=crop&q=80';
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
              <button
                type="button"
                onClick={() => openApplyModal()}
                className="px-5 py-2 text-xs font-bold text-white bg-[#344238] hover:bg-[#263129] rounded-xl shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C6A15B]" />
                <span>Apply Now</span>
              </button>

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
                className="px-5 py-2 text-xs font-bold text-white bg-[#879A77] hover:bg-[#344238] rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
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
                      <th className="p-3.5 text-right">Apply</th>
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
                        <td className="p-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => openApplyModal(course.name)}
                            className="px-3 py-1.5 text-xs font-bold text-white bg-[#344238] hover:bg-[#879A77] rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Apply</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </td>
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

          {/* TAB 4: FACILITIES */}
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

          {/* REVIEWS */}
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

      {/* MODAL 3: ADMISSION APPLICATION & PAYMENT */}
      <Modal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        title={`Apply to ${institute.shortName || institute.name}`}
      >
        <div className="space-y-5">
          {/* Progress Steps Header */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs">
            <div className={`flex items-center gap-1.5 font-bold ${applyStep === 'info' ? 'text-[#344238]' : 'text-emerald-700'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                applyStep === 'info' ? 'bg-[#344238] text-white' : 'bg-emerald-600 text-white'
              }`}>
                {applyStep !== 'info' ? '✓' : '1'}
              </span>
              <span>1. Student Details</span>
            </div>
            <div className="w-8 h-px bg-slate-200" />
            <div className={`flex items-center gap-1.5 font-bold ${
              applyStep === 'payment' ? 'text-[#344238]' : applyStep === 'success' ? 'text-emerald-700' : 'text-slate-400'
            }`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                applyStep === 'payment' ? 'bg-[#344238] text-white' : applyStep === 'success' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>
                {applyStep === 'success' ? '✓' : '2'}
              </span>
              <span>2. Application Fee (₹500)</span>
            </div>
            <div className="w-8 h-px bg-slate-200" />
            <div className={`flex items-center gap-1.5 font-bold ${applyStep === 'success' ? 'text-emerald-700' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                applyStep === 'success' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>
                3
              </span>
              <span>3. Confirmation</span>
            </div>
          </div>

          {/* STEP 1: STUDENT INFO FORM */}
          {applyStep === 'info' && (
            <form onSubmit={handleInfoNext} className="space-y-4 text-xs">
              <div className="p-3 bg-[#E8EDE4] rounded-xl border border-[#A9B69C]/40 text-[#344238]">
                <span className="text-[10px] font-bold uppercase tracking-wider block text-[#344238]/80">Selected Institution</span>
                <p className="font-extrabold text-sm text-[#263129]">{institute.name}</p>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Course / Program to Apply *</label>
                <select
                  required
                  value={applyForm.course}
                  onChange={(e) => setApplyForm({ ...applyForm, course: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238] font-medium"
                >
                  <option value="">Select a Course</option>
                  {institute.popularCourses.map((c, i) => (
                    <option key={`p-${i}`} value={c}>{c}</option>
                  ))}
                  {institute.coursesList?.map((c) => (
                    <option key={c.id} value={c.name}>{c.name} ({c.degreeLevel})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={applyForm.fullName}
                    onChange={(e) => setApplyForm({ ...applyForm, fullName: e.target.value })}
                    placeholder="e.g. Samuel Konyak"
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={applyForm.phone}
                    onChange={(e) => setApplyForm({ ...applyForm, phone: e.target.value })}
                    placeholder="e.g. 9876543210"
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={applyForm.email}
                    onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                    placeholder="student@example.com"
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Highest Qualification *</label>
                  <select
                    value={applyForm.qualification}
                    onChange={(e) => setApplyForm({ ...applyForm, qualification: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                  >
                    <option value="10th Pass">10th Pass (Matriculation)</option>
                    <option value="12th Pass">12th Pass (Higher Secondary)</option>
                    <option value="Graduate">Undergraduate Degree</option>
                    <option value="Post Graduate">Postgraduate Degree</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Marks (% / CGPA)</label>
                  <input
                    type="text"
                    value={applyForm.percentage}
                    onChange={(e) => setApplyForm({ ...applyForm, percentage: e.target.value })}
                    placeholder="e.g. 78.5%"
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Home District</label>
                  <select
                    value={applyForm.district}
                    onChange={(e) => setApplyForm({ ...applyForm, district: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                  >
                    <option value="Kohima">Kohima</option>
                    <option value="Dimapur">Dimapur</option>
                    <option value="Mokokchung">Mokokchung</option>
                    <option value="Mon">Mon</option>
                    <option value="Tuensang">Tuensang</option>
                    <option value="Wokha">Wokha</option>
                    <option value="Zunheboto">Zunheboto</option>
                    <option value="Phek">Phek</option>
                    <option value="Other">Other State / Outside</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Hostel Housing Needed?</label>
                  <select
                    value={applyForm.hostelRequired}
                    onChange={(e) => setApplyForm({ ...applyForm, hostelRequired: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                  >
                    <option value="No">No (Day Scholar)</option>
                    <option value="Yes">Yes (Require Hostel)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Additional Notes / Remarks</label>
                <textarea
                  rows={2}
                  value={applyForm.notes}
                  onChange={(e) => setApplyForm({ ...applyForm, notes: e.target.value })}
                  placeholder="Mention any scholarship requests, sports quota, or special accommodations..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#344238] hover:bg-[#263129] text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs"
              >
                <span>Proceed to Application Fee Payment (₹500)</span>
                <ChevronRight className="w-4 h-4 text-[#C6A15B]" />
              </button>
            </form>
          )}

          {/* STEP 2: PAYMENT GATEWAY */}
          {applyStep === 'payment' && (
            <div className="space-y-4 text-xs animate-fade-in">
              <button
                type="button"
                onClick={() => setApplyStep('info')}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back to Student Information</span>
              </button>

              {/* Order / Fee Summary */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{institute.name}</p>
                    <p className="text-[#879A77] font-semibold text-xs">Application for {applyForm.course}</p>
                  </div>
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-bold text-[10px] uppercase tracking-wider">
                    Registration Fee
                  </span>
                </div>
                <div className="space-y-1 pt-1 text-slate-600">
                  <div className="flex justify-between">
                    <span>Applicant Name:</span>
                    <span className="font-bold text-slate-800">{applyForm.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Application & Form Fee:</span>
                    <span className="font-bold text-slate-800">₹500.00</span>
                  </div>
                  <div className="flex justify-between text-emerald-700">
                    <span>Online Processing Fee:</span>
                    <span className="font-bold">FREE (₹0)</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-[#344238]">
                    <span>Total Amount Payable:</span>
                    <span className="text-base text-[#263129]">₹500.00</span>
                  </div>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2">
                <label className="font-bold text-slate-800 block">Select Payment Method</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-xl border font-bold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'border-[#344238] bg-[#E8EDE4] text-[#263129] shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-[#344238]" />
                    <span className="text-[11px]">UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border font-bold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#344238] bg-[#E8EDE4] text-[#263129] shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#344238]" />
                    <span className="text-[11px]">Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-xl border font-bold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'netbanking'
                        ? 'border-[#344238] bg-[#E8EDE4] text-[#263129] shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-[#344238]" />
                    <span className="text-[11px]">Net Banking</span>
                  </button>
                </div>
              </div>

              {/* Payment Input Forms */}
              <form onSubmit={handleProcessPayment} className="space-y-4 pt-1">
                {paymentMethod === 'upi' && (
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    {/* Sub-option Selector */}
                    <div className="flex gap-1.5 p-1 bg-slate-200/70 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setUpiSubOption('qr')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          upiSubOption === 'qr' ? 'bg-white text-[#263129] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Scan QR Code</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setUpiSubOption('vpa')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          upiSubOption === 'vpa' ? 'bg-white text-[#263129] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span>Enter UPI ID / VPA</span>
                      </button>
                    </div>

                    {upiSubOption === 'qr' ? (
                      <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-slate-200 text-center space-y-3 shadow-2xs">
                        <span className="text-xs font-extrabold text-[#263129]">Scan to Pay Application Fee (₹500.00)</span>
                        
                        {/* Interactive QR Box */}
                        <div 
                          onClick={(e) => handleProcessPayment(e)}
                          className="relative group p-3 bg-white rounded-2xl border-2 border-dashed border-[#879A77] hover:border-[#344238] cursor-pointer transition-all hover:scale-105 shadow-xs"
                          title="Click to simulate instant QR scan and payment"
                        >
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=nagalandedu@upi&pn=${institute.name}&am=500&cu=INR`)}`}
                            alt="UPI QR Code"
                            className="w-40 h-40 object-contain rounded-lg"
                          />
                          <div className="absolute inset-0 bg-[#344238]/90 text-white rounded-xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-2 text-center">
                            <CheckCircle2 className="w-8 h-8 text-[#C6A15B] mb-1 animate-bounce" />
                            <span className="text-xs font-extrabold">Tap / Click QR Code to Pay</span>
                            <span className="text-[10px] text-emerald-200 mt-0.5">Instant Verification</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 w-full max-w-xs text-[11px] p-2 bg-slate-50 rounded-xl border border-slate-200 text-slate-700">
                          <span className="truncate">VPA: <strong className="font-mono text-slate-900">nagalandedu@upi</strong></span>
                          <button
                            type="button"
                            onClick={copyUpiToClipboard}
                            className="px-2.5 py-1 bg-[#344238] hover:bg-[#263129] text-white rounded-lg text-[10px] font-bold shrink-0 flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            {copiedUpi ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="text-[10px] text-slate-500 font-medium">
                          Supports Google Pay • PhonePe • Paytm • BHIM • Cred
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700">UPI ID / Virtual Payment Address *</label>
                        <input
                          type="text"
                          required={upiSubOption === 'vpa'}
                          value={paymentForm.upiId}
                          onChange={(e) => setPaymentForm({ ...paymentForm, upiId: e.target.value })}
                          placeholder="e.g. 9876543210@paytm / student@upi / name@okaxis"
                          className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238] bg-white font-medium text-xs"
                        />
                        <p className="text-[10px] text-slate-500 pt-0.5">A payment collect request will be sent to your UPI app for authorization.</p>
                      </div>
                    )}
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Card Number *</label>
                      <input
                        type="text"
                        required
                        maxLength={19}
                        value={paymentForm.cardNumber}
                        onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                        placeholder="4532 •••• •••• 8892"
                        className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238] bg-white font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700">Expiry (MM/YY) *</label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={paymentForm.cardExpiry}
                          onChange={(e) => setPaymentForm({ ...paymentForm, cardExpiry: e.target.value })}
                          placeholder="12/28"
                          className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238] bg-white text-center font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700">CVV / CVC *</label>
                        <input
                          type="password"
                          required
                          maxLength={4}
                          value={paymentForm.cardCvc}
                          onChange={(e) => setPaymentForm({ ...paymentForm, cardCvc: e.target.value })}
                          placeholder="•••"
                          className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238] bg-white text-center font-mono"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Cardholder Name *</label>
                      <input
                        type="text"
                        required
                        value={paymentForm.cardName}
                        onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                        placeholder="Name as printed on card"
                        className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238] bg-white"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Select Bank *</label>
                      <select
                        value={paymentForm.bankName}
                        onChange={(e) => setPaymentForm({ ...paymentForm, bankName: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#344238] bg-white font-medium"
                      >
                        <option value="SBI">State Bank of India (SBI)</option>
                        <option value="HDFC">HDFC Bank</option>
                        <option value="ICICI">ICICI Bank</option>
                        <option value="AXIS">Axis Bank</option>
                        <option value="PNB">Punjab National Bank</option>
                        <option value="CANARA">Canara Bank</option>
                        <option value="IDBI">IDBI Bank</option>
                      </select>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 text-[11px] text-slate-500 justify-center pt-1">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Encrypted 256-Bit SSL Payment Gateway</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 ml-1" />
                </div>

                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="w-full py-3 bg-[#344238] hover:bg-[#263129] disabled:bg-slate-400 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs"
                >
                  {isProcessingPayment ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#C6A15B]" />
                      <span>Verifying & Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#C6A15B]" />
                      <span>Pay ₹500.00 & Complete Application</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* STEP 3: SUCCESS RECEIPT */}
          {applyStep === 'success' && (
            <div className="text-center py-4 space-y-4 animate-fade-in text-xs">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-extrabold rounded-full text-[10px] uppercase tracking-wider">
                  Payment Verified & Paid
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-sans mt-2">Application & Fee Received!</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Your admission application for <strong>{applyForm.course}</strong> at <strong>{institute.name}</strong> is confirmed.
                </p>
              </div>

              {/* Digital Payment Receipt (Capturable via html2canvas) */}
              <div ref={receiptRef} className="p-5 bg-white rounded-2xl border border-slate-200 space-y-3 text-left shadow-xs">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2.5">
                  <div>
                    <span className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] block">Official Payment Receipt</span>
                    <span className="text-[10px] text-slate-500 font-medium">{institute.name}</span>
                  </div>
                  <span className="font-mono font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg text-xs">PAID ₹500.00</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] border-b border-slate-200 pb-2.5 bg-slate-50 p-2.5 rounded-xl">
                  <div>
                    <span className="text-slate-500 block text-[10px] font-semibold">Application Ref ID</span>
                    <span className="font-extrabold text-[#344238] font-mono text-xs">{applicationId}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] font-semibold">Transaction ID</span>
                    <span className="font-extrabold text-slate-800 font-mono text-xs">{transactionId}</span>
                  </div>
                </div>

                <div className="space-y-2 text-[11px] pt-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Applicant Name:</span>
                    <span className="font-bold text-slate-900">{applyForm.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Phone / Mobile:</span>
                    <span className="font-semibold text-slate-800">{applyForm.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Email Address:</span>
                    <span className="font-semibold text-slate-800">{applyForm.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Course Program:</span>
                    <span className="font-bold text-slate-900">{applyForm.course}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Payment Mode:</span>
                    <span className="font-bold text-slate-900 uppercase">{paymentMethod}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-2 text-[10px]">
                    <span className="text-slate-500">Transaction Timestamp:</span>
                    <span className="font-medium text-slate-700">{new Date().toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="flex-1 py-2.5 bg-[#344238] hover:bg-[#263129] disabled:bg-slate-400 text-white font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5 text-xs shadow-xs"
                >
                  {isGeneratingPdf ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C6A15B]" />
                      <span>Generating PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 text-[#C6A15B]" />
                      <span>Download Receipt (PDF)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-colors cursor-pointer text-xs border border-slate-300"
                >
                  Done & Close
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>

    </div>
  );
};
