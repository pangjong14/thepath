import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Institute, CourseOffering, Review, StandaloneScholarship, EducationUpdate, NagalandDistrict, User, SearchStat } from '../types';
import { Modal } from '../components/common/Modal';
import { 
  Building2, BookOpen, MessageSquare, Plus, Edit, Trash2, Search, 
  ShieldCheck, ArrowLeft, BarChart3, Users, Star, CheckCircle2, Award, Bell, MapPin, ExternalLink
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { 
    institutes, courses, reviews, scholarships, educationUpdates, districts, usersList, searchStatsList, navigateTo, 
    addInstitute, updateInstitute, deleteInstitute,
    addCourse, updateCourse, deleteCourse,
    deleteReview,
    addScholarship, updateScholarship, deleteScholarship,
    addEducationUpdate, updateEducationUpdate, deleteEducationUpdate,
    addDistrict, updateDistrict, deleteDistrict,
    updateUserRole, deleteUser
  } = useApp();

  type TabType = 'institutes' | 'courses' | 'districts' | 'scholarships' | 'updates' | 'reviews' | 'users' | 'analytics';
  const [activeTab, setActiveTab] = useState<TabType>('institutes');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals state
  const [instModalOpen, setInstModalOpen] = useState(false);
  const [editingInstId, setEditingInstId] = useState<string | null>(null);
  const [instForm, setInstForm] = useState<Partial<Institute>>({
    name: '',
    shortName: '',
    location: 'Kohima, Nagaland',
    district: 'Kohima',
    city: 'Kohima',
    state: 'Nagaland',
    type: 'Government',
    minFees: 15000,
    maxFees: 45000,
    rating: 4.5,
    reviewCount: 1,
    tagline: '',
    description: '',
    popularCourses: ['B.A. Political Science', 'B.Sc Physics'],
    coursesList: [],
    facilities: ['Wi-Fi Campus', 'Library', 'Hostel'],
    hostelAvailable: true,
    boysHostelAvailable: true,
    girlsHostelAvailable: true,
    hostelFee: 20000,
    placement: { year: '2025', placementRate: 75, avgPackage: '₹ 4.5 LPA', highestPackage: '₹ 10 LPA', topRecruiters: ['State Govt'] },
    admissionProcess: 'Merit list based on NBSE board marks.',
    eligibilityOverview: 'Passed 10+2 with minimum 50% aggregate.',
    entranceExams: ['Direct Merit'],
    studyMode: 'Offline',
    website: 'https://example.edu.in',
    phone: '+91 370 2290123',
    email: 'admissions@example.edu.in',
    establishedYear: 1978,
    accreditation: 'NAAC Accredited',
    logo: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80',
    coordinates: { lat: 25.67, lng: 94.10 }
  });

  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseForm, setCourseForm] = useState<Partial<CourseOffering>>({
    name: '',
    category: 'Arts & Science',
    duration: '3 Years',
    avgFees: '₹ 12,000 / Year',
    description: '',
    eligibility: 'Passed 10+2',
    careerOpportunities: ['Civil Services', 'Teaching', 'Research'],
    popularInstitutesCount: 5
  });

  const [schModalOpen, setSchModalOpen] = useState(false);
  const [editingSchId, setEditingSchId] = useState<string | null>(null);
  const [schForm, setSchForm] = useState<Partial<StandaloneScholarship>>({
    title: '',
    category: 'State',
    provider: 'Directorate of Higher Education Nagaland',
    amount: '₹ 15,000 / Year',
    eligibility: 'Nagaland ST Domicile with 60% in HSSLC',
    deadline: '30 November 2025',
    description: '',
    applicationMode: 'Online Portal',
    officialPortalUrl: 'https://scholarships.gov.in',
    isDemoData: true
  });

  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [editingUpdateId, setEditingUpdateId] = useState<string | null>(null);
  const [updateForm, setUpdateForm] = useState<Partial<EducationUpdate>>({
    title: '',
    category: 'Admission',
    date: '10 Aug 2025',
    summary: '',
    source: 'Directorate of Technical Education',
    isImportant: true,
    linkUrl: 'https://dtenagaland.org.in'
  });

  const [districtModalOpen, setDistrictModalOpen] = useState(false);
  const [editingDistrictId, setEditingDistrictId] = useState<string | null>(null);
  const [districtForm, setDistrictForm] = useState<Partial<NagalandDistrict>>({
    name: '',
    majorTowns: ['Town Center'],
    instituteCount: 5,
    popularSkills: ['B.A', 'B.Sc'],
    description: '',
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=600&auto=format&fit=crop&q=80'
  });

  // Handlers
  const handleInstSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instForm.name) return;
    if (editingInstId) updateInstitute(editingInstId, instForm);
    else addInstitute(instForm as Omit<Institute, 'id'>);
    setInstModalOpen(false);
    setEditingInstId(null);
  };

  const handleCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseForm.name) return;
    if (editingCourseId) updateCourse(editingCourseId, courseForm);
    else addCourse(courseForm as Omit<CourseOffering, 'id'>);
    setCourseModalOpen(false);
    setEditingCourseId(null);
  };

  const handleSchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schForm.title) return;
    if (editingSchId) updateScholarship(editingSchId, schForm);
    else addScholarship(schForm as Omit<StandaloneScholarship, 'id'>);
    setSchModalOpen(false);
    setEditingSchId(null);
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateForm.title) return;
    if (editingUpdateId) updateEducationUpdate(editingUpdateId, updateForm);
    else addEducationUpdate(updateForm as Omit<EducationUpdate, 'id'>);
    setUpdateModalOpen(false);
    setEditingUpdateId(null);
  };

  const handleDistrictSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!districtForm.name) return;
    if (editingDistrictId) updateDistrict(editingDistrictId, districtForm);
    else addDistrict(districtForm as Omit<NagalandDistrict, 'id'>);
    setDistrictModalOpen(false);
    setEditingDistrictId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-screen bg-[#F7F5EF]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9DED5] pb-6">
        <div>
          <button
            onClick={() => navigateTo('/')}
            className="text-xs font-bold text-slate-500 hover:text-[#879A77] inline-flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Platform
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#263129] font-sans flex items-center gap-2">
            <ShieldCheck className="w-7 h-7 text-[#879A77]" />
            Nagaland Education Admin Portal
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Full management suite for Nagaland institutes, degree courses, districts, scholarships, news circulars, student reviews, users, and search analytics.
          </p>
        </div>

        {/* Primary Action Button based on Active Tab */}
        <div className="flex items-center gap-2">
          {activeTab === 'institutes' && (
            <button
              onClick={() => { setEditingInstId(null); setInstModalOpen(true); }}
              className="px-4 py-2.5 bg-[#344238] hover:bg-[#879A77] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Institute</span>
            </button>
          )}
          {activeTab === 'courses' && (
            <button
              onClick={() => { setEditingCourseId(null); setCourseModalOpen(true); }}
              className="px-4 py-2.5 bg-[#344238] hover:bg-[#879A77] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Course</span>
            </button>
          )}
          {activeTab === 'scholarships' && (
            <button
              onClick={() => { setEditingSchId(null); setSchModalOpen(true); }}
              className="px-4 py-2.5 bg-[#344238] hover:bg-[#879A77] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Scholarship</span>
            </button>
          )}
          {activeTab === 'updates' && (
            <button
              onClick={() => { setEditingUpdateId(null); setUpdateModalOpen(true); }}
              className="px-4 py-2.5 bg-[#344238] hover:bg-[#879A77] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Education Circular</span>
            </button>
          )}
          {activeTab === 'districts' && (
            <button
              onClick={() => { setEditingDistrictId(null); setDistrictModalOpen(true); }}
              className="px-4 py-2.5 bg-[#344238] hover:bg-[#879A77] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add District</span>
            </button>
          )}
        </div>
      </div>

      {/* OVERVIEW METRICS CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Institutes</span>
          <p className="text-xl font-extrabold text-[#263129]">{institutes.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Courses</span>
          <p className="text-xl font-extrabold text-[#879A77]">{courses.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Districts</span>
          <p className="text-xl font-extrabold text-[#344238]">{districts.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Scholarships</span>
          <p className="text-xl font-extrabold text-[#C6A15B]">{scholarships.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Circulars</span>
          <p className="text-xl font-extrabold text-[#879A77]">{educationUpdates.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Reviews</span>
          <p className="text-xl font-extrabold text-emerald-700">{reviews.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Users</span>
          <p className="text-xl font-extrabold text-purple-700">{usersList.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-[#D9DED5] shadow-xs space-y-1">
          <span className="text-[9px] font-bold uppercase text-slate-400">Searches</span>
          <p className="text-xl font-extrabold text-amber-600">14.2k</p>
        </div>
      </div>

      {/* TABS & SEARCH BAR */}
      <div className="bg-white rounded-3xl border border-[#D9DED5] shadow-xs p-6 space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'institutes', label: 'Institutes', icon: Building2 },
              { id: 'courses', label: 'Courses', icon: BookOpen },
              { id: 'districts', label: 'Districts', icon: MapPin },
              { id: 'scholarships', label: 'Scholarships', icon: Award },
              { id: 'updates', label: 'Updates', icon: Bell },
              { id: 'reviews', label: 'Reviews', icon: MessageSquare },
              { id: 'users', label: 'Users', icon: Users },
              { id: 'analytics', label: 'Search Stats', icon: BarChart3 }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#344238] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-[#E8EDE4]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search table items..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-[#D9DED5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#879A77]"
            />
          </div>
        </div>

        {/* TAB 1: INSTITUTES TABLE */}
        {activeTab === 'institutes' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">Institute Name</th>
                  <th className="p-3">District & Location</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Rating</th>
                  <th className="p-3">Annual Fees</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {institutes.filter(i => (i.name && i.name.toLowerCase().includes(searchTerm.toLowerCase())) || (i.location && i.location.toLowerCase().includes(searchTerm.toLowerCase()))).map(inst => (
                  <tr key={inst.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900 flex items-center gap-2">
                      <img src={inst.logo} alt={inst.name} className="w-7 h-7 rounded-lg object-cover" />
                      <span className="truncate max-w-xs">{inst.name}</span>
                    </td>
                    <td className="p-3 text-slate-600">{inst.district || 'Nagaland'}, {inst.location}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-[#E8EDE4] text-[#344238] rounded-md">
                        {inst.type}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-amber-600">★ {inst.rating}</td>
                    <td className="p-3 font-semibold text-slate-700">₹{(inst.minFees/1000).toFixed(0)}k - ₹{(inst.maxFees/100000).toFixed(1)}L</td>
                    <td className="p-3 text-right space-x-1">
                      <button
                        onClick={() => { setEditingInstId(inst.id); setInstForm(inst); setInstModalOpen(true); }}
                        className="p-1.5 text-[#879A77] hover:bg-[#E8EDE4] rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { if (confirm('Delete institute?')) deleteInstitute(inst.id); }}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: COURSES TABLE */}
        {activeTab === 'courses' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">Course Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Duration</th>
                  <th className="p-3">Avg Fees</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {courses.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{c.name}</td>
                    <td className="p-3"><span className="px-2 py-0.5 text-[10px] bg-slate-100 font-bold text-slate-700 rounded">{c.category}</span></td>
                    <td className="p-3 font-medium text-slate-600">{c.duration}</td>
                    <td className="p-3 font-bold text-[#344238]">{c.avgFees}</td>
                    <td className="p-3 text-right space-x-1">
                      <button onClick={() => { setEditingCourseId(c.id); setCourseForm(c); setCourseModalOpen(true); }} className="p-1.5 text-[#879A77] hover:bg-[#E8EDE4] rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => { if (confirm('Delete course?')) deleteCourse(c.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: DISTRICTS TABLE */}
        {activeTab === 'districts' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">District</th>
                  <th className="p-3">Major Towns</th>
                  <th className="p-3">Institutes Count</th>
                  <th className="p-3">Popular Fields</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {districts.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase())).map(d => (
                  <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-[#263129]">{d.name}</td>
                    <td className="p-3 text-slate-600 max-w-xs truncate">{d.majorTowns.join(', ')}</td>
                    <td className="p-3 font-bold text-[#879A77]">{d.instituteCount}</td>
                    <td className="p-3 text-slate-600 max-w-xs truncate">{(d.popularSkills || []).join(', ')}</td>
                    <td className="p-3 text-right space-x-1">
                      <button onClick={() => { setEditingDistrictId(d.id); setDistrictForm(d); setDistrictModalOpen(true); }} className="p-1.5 text-[#879A77] hover:bg-[#E8EDE4] rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => { if (confirm('Delete district?')) deleteDistrict(d.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 4: SCHOLARSHIPS TABLE */}
        {activeTab === 'scholarships' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">Scholarship Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Provider</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Deadline</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scholarships.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase())).map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-[#263129] max-w-xs truncate">{s.title}</td>
                    <td className="p-3"><span className="px-2 py-0.5 text-[10px] bg-[#E8EDE4] font-bold text-[#344238] rounded">{s.category}</span></td>
                    <td className="p-3 text-slate-600 max-w-xs truncate">{s.provider}</td>
                    <td className="p-3 font-bold text-[#344238]">{s.amount}</td>
                    <td className="p-3 text-slate-500">{s.deadline}</td>
                    <td className="p-3 text-right space-x-1">
                      <button onClick={() => { setEditingSchId(s.id); setSchForm(s); setSchModalOpen(true); }} className="p-1.5 text-[#879A77] hover:bg-[#E8EDE4] rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => { if (confirm('Delete scholarship?')) deleteScholarship(s.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 5: UPDATES TABLE */}
        {activeTab === 'updates' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">Circular Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Source</th>
                  <th className="p-3">Date</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {educationUpdates.filter(u => u.title.toLowerCase().includes(searchTerm.toLowerCase())).map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-[#263129] max-w-xs truncate">{u.title}</td>
                    <td className="p-3"><span className="px-2 py-0.5 text-[10px] bg-[#E8EDE4] font-bold text-[#344238] rounded">{u.category}</span></td>
                    <td className="p-3 text-slate-600">{u.source}</td>
                    <td className="p-3 text-slate-500">{u.date}</td>
                    <td className="p-3 text-right space-x-1">
                      <button onClick={() => { setEditingUpdateId(u.id); setUpdateForm(u); setUpdateModalOpen(true); }} className="p-1.5 text-[#879A77] hover:bg-[#E8EDE4] rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => { if (confirm('Delete circular?')) deleteEducationUpdate(u.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 6: REVIEWS TABLE */}
        {activeTab === 'reviews' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">Student</th>
                  <th className="p-3">Course</th>
                  <th className="p-3">Rating</th>
                  <th className="p-3">Review Text</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reviews.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-[#263129]">{r.studentName}</td>
                    <td className="p-3 text-slate-600">{r.course}</td>
                    <td className="p-3 font-bold text-amber-600">★ {r.rating}</td>
                    <td className="p-3 text-slate-600 max-w-sm truncate">{r.reviewText}</td>
                    <td className="p-3 text-right">
                      <button onClick={() => { if (confirm('Delete review?')) deleteReview(r.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 7: USERS TABLE */}
        {activeTab === 'users' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">User Name</th>
                  <th className="p-3">Email Address</th>
                  <th className="p-3">Role</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {usersList.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-[#263129] flex items-center gap-2">
                      <img src={u.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'} className="w-6 h-6 rounded-full" />
                      {u.name}
                    </td>
                    <td className="p-3 text-slate-600">{u.email}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                        u.role === 'admin' ? 'bg-[#344238] text-white' : 'bg-[#E8EDE4] text-[#344238]'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => updateUserRole(u.id, u.role === 'admin' ? 'student' : 'admin')}
                        className="px-2 py-1 text-[10px] font-bold text-[#344238] bg-[#EDE9DF] hover:bg-[#D9DED5] rounded"
                      >
                        Toggle Role
                      </button>
                      <button onClick={() => { if (confirm('Delete user?')) deleteUser(u.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 8: SEARCH ANALYTICS TABLE */}
        {activeTab === 'analytics' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F5EF] text-[#263129] uppercase font-bold border-b border-[#D9DED5]">
                  <th className="p-3">Search Phrase / Term</th>
                  <th className="p-3">Search Category</th>
                  <th className="p-3">Volume Count</th>
                  <th className="p-3">Last Searched</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {searchStatsList.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-[#263129]">{s.searchTerm}</td>
                    <td className="p-3"><span className="px-2 py-0.5 text-[10px] bg-[#E8EDE4] font-bold text-[#344238] rounded">{s.category}</span></td>
                    <td className="p-3 font-extrabold text-[#344238]">{s.count.toLocaleString()}</td>
                    <td className="p-3 text-slate-500">{s.lastSearched}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* INSTITUTE MODAL */}
      {instModalOpen && (
        <Modal isOpen={instModalOpen} onClose={() => setInstModalOpen(false)} title={editingInstId ? 'Edit Institute' : 'Add Nagaland Institute'}>
          <form onSubmit={handleInstSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Institute Name</label>
              <input type="text" value={instForm.name || ''} onChange={e => setInstForm({ ...instForm, name: e.target.value })} required className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">District</label>
                <input type="text" value={instForm.district || ''} onChange={e => setInstForm({ ...instForm, district: e.target.value, location: `${e.target.value}, Nagaland` })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Type</label>
                <select value={instForm.type || 'Government'} onChange={e => setInstForm({ ...instForm, type: e.target.value as any })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs">
                  <option value="Government">Government</option>
                  <option value="Private">Private</option>
                  <option value="Autonomous Institution">Autonomous Institution</option>
                  <option value="Coaching">Coaching</option>
                </select>
              </div>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Description</label>
              <textarea value={instForm.description || ''} onChange={e => setInstForm({ ...instForm, description: e.target.value })} rows={3} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Min Fees (₹)</label>
                <input type="number" value={instForm.minFees || 10000} onChange={e => setInstForm({ ...instForm, minFees: Number(e.target.value) })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Max Fees (₹)</label>
                <input type="number" value={instForm.maxFees || 50000} onChange={e => setInstForm({ ...instForm, maxFees: Number(e.target.value) })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
              </div>
            </div>
            <button type="submit" className="w-full py-3 bg-[#344238] hover:bg-[#879A77] text-white font-bold rounded-xl text-xs transition-colors">
              Save Institute
            </button>
          </form>
        </Modal>
      )}

      {/* COURSE MODAL */}
      {courseModalOpen && (
        <Modal isOpen={courseModalOpen} onClose={() => setCourseModalOpen(false)} title={editingCourseId ? 'Edit Course' : 'Add Course'}>
          <form onSubmit={handleCourseSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Course Name</label>
              <input type="text" value={courseForm.name || ''} onChange={e => setCourseForm({ ...courseForm, name: e.target.value })} required className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Category</label>
                <input type="text" value={courseForm.category || ''} onChange={e => setCourseForm({ ...courseForm, category: e.target.value as any })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Duration</label>
                <input type="text" value={courseForm.duration || ''} onChange={e => setCourseForm({ ...courseForm, duration: e.target.value })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
              </div>
            </div>
            <button type="submit" className="w-full py-3 bg-[#344238] hover:bg-[#879A77] text-white font-bold rounded-xl text-xs transition-colors">
              Save Course
            </button>
          </form>
        </Modal>
      )}

      {/* SCHOLARSHIP MODAL */}
      {schModalOpen && (
        <Modal isOpen={schModalOpen} onClose={() => setSchModalOpen(false)} title={editingSchId ? 'Edit Scholarship' : 'Add Scholarship'}>
          <form onSubmit={handleSchSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Title</label>
              <input type="text" value={schForm.title || ''} onChange={e => setSchForm({ ...schForm, title: e.target.value })} required className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Category</label>
                <select value={schForm.category || 'State'} onChange={e => setSchForm({ ...schForm, category: e.target.value as any })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs">
                  <option value="State">State</option>
                  <option value="Government">Government</option>
                  <option value="Merit">Merit</option>
                  <option value="Need-Based">Need-Based</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Amount</label>
                <input type="text" value={schForm.amount || ''} onChange={e => setSchForm({ ...schForm, amount: e.target.value })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
              </div>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Eligibility</label>
              <input type="text" value={schForm.eligibility || ''} onChange={e => setSchForm({ ...schForm, eligibility: e.target.value })} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <button type="submit" className="w-full py-3 bg-[#344238] hover:bg-[#879A77] text-white font-bold rounded-xl text-xs transition-colors">
              Save Scholarship
            </button>
          </form>
        </Modal>
      )}

      {/* UPDATE MODAL */}
      {updateModalOpen && (
        <Modal isOpen={updateModalOpen} onClose={() => setUpdateModalOpen(false)} title={editingUpdateId ? 'Edit Circular' : 'Add Circular'}>
          <form onSubmit={handleUpdateSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Title</label>
              <input type="text" value={updateForm.title || ''} onChange={e => setUpdateForm({ ...updateForm, title: e.target.value })} required className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Summary</label>
              <textarea value={updateForm.summary || ''} onChange={e => setUpdateForm({ ...updateForm, summary: e.target.value })} rows={3} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <button type="submit" className="w-full py-3 bg-[#344238] hover:bg-[#879A77] text-white font-bold rounded-xl text-xs transition-colors">
              Save Education Circular
            </button>
          </form>
        </Modal>
      )}

      {/* DISTRICT MODAL */}
      {districtModalOpen && (
        <Modal isOpen={districtModalOpen} onClose={() => setDistrictModalOpen(false)} title={editingDistrictId ? 'Edit District' : 'Add Nagaland District'}>
          <form onSubmit={handleDistrictSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">District Name</label>
              <input type="text" value={districtForm.name || ''} onChange={e => setDistrictForm({ ...districtForm, name: e.target.value })} required className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Description</label>
              <textarea value={districtForm.description || ''} onChange={e => setDistrictForm({ ...districtForm, description: e.target.value })} rows={3} className="w-full p-2.5 border border-[#D9DED5] rounded-xl text-xs" />
            </div>
            <button type="submit" className="w-full py-3 bg-[#344238] hover:bg-[#879A77] text-white font-bold rounded-xl text-xs transition-colors">
              Save District
            </button>
          </form>
        </Modal>
      )}

    </div>
  );
};
