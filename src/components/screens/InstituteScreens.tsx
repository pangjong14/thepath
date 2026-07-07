import React, { useState } from 'react';
import { 
  Plus, Users, BookOpen, Star, AlertCircle, TrendingUp, Check, X, 
  Trash2, FileText, Image, Save, Eye, ChevronRight, BarChart3, HelpCircle 
} from 'lucide-react';
import { Institute, Course, Application } from '../../types';
import { mockCourses } from '../../mockData';
import { Badge } from '../UIElements';

interface InstituteScreensProps {
  currentView: string;
  setView: (view: string) => void;
  institute: Institute;
  onUpdateInstitute: (updated: Institute) => void;
  applications: Application[];
  onUpdateApplicationStatus: (id: string, status: 'Pending' | 'Approved' | 'Rejected' | 'In Review', remarks: string) => void;
  addToast: (message: string, type: 'success' | 'warning' | 'error' | 'info') => void;
}

export const InstituteScreens: React.FC<InstituteScreensProps> = ({
  currentView,
  setView,
  institute,
  onUpdateInstitute,
  applications,
  onUpdateApplicationStatus,
  addToast
}) => {
  // Form edit states
  const [profileForm, setProfileForm] = useState({ ...institute });
  const [courseList, setCourseList] = useState<Course[]>(mockCourses.filter(c => c.instituteId === institute.id));
  const [newCourse, setNewCourse] = useState({ title: '', duration: '2 Years', fees: 15000, level: 'All Levels' as any, delivery: 'Online' as any, category: 'Computer Science', description: '', seats: 50 });
  const [showAddCourse, setShowAddCourse] = useState(false);

  // Intakes
  const [intakes, setIntakes] = useState({
    fall: true,
    spring: false,
    criteria: 'Applicants must possess a minimum GPA of 3.0, verified high-school certificates, and professional English proficiency scores (TOEFL 80+ / IELTS 6.5+).'
  });

  // Response text for review comments
  const [reviewResponses, setReviewResponses] = useState<Record<string, string>>({});

  // Faculty state
  const [facList, setFacList] = useState([...institute.faculty]);
  const [newFac, setNewFac] = useState({ name: '', role: '', qualification: '', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150' });

  // Gallery
  const [gallery, setGallery] = useState([...institute.gallery]);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateInstitute({ ...profileForm });
    addToast('Institute public profile updated.', 'success');
  };

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.title || !newCourse.description) {
      addToast('Please fill in required course fields.', 'error');
      return;
    }
    const created: Course = {
      id: 'c-new-' + Date.now(),
      instituteId: institute.id,
      ...newCourse,
      rating: 5.0
    };
    setCourseList([...courseList, created]);
    addToast(`"${created.title}" successfully launched!`, 'success');
    setNewCourse({ title: '', duration: '2 Years', fees: 15000, level: 'All Levels', delivery: 'Online', category: 'Computer Science', description: '', seats: 50 });
    setShowAddCourse(false);
  };

  const handleDeleteCourse = (id: string) => {
    setCourseList(courseList.filter(c => c.id !== id));
    addToast('Program archived from catalogs.', 'warning');
  };

  const handleAddFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFac.name || !newFac.role) return;
    const added = { ...newFac, id: 'fac-' + Date.now() };
    setFacList([...facList, added]);
    addToast(`${newFac.name} added to the public board.`, 'success');
    setNewFac({ name: '', role: '', qualification: '', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150' });
  };

  const handleAddGalleryImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryUrl) return;
    setGallery([...gallery, newGalleryUrl]);
    addToast('Gallery folder synchronized.', 'success');
    setNewGalleryUrl('');
  };

  const handleReviewReply = (revId: string) => {
    const text = reviewResponses[revId];
    if (!text) return;
    const targetRev = institute.reviews.find(r => r.id === revId);
    if (targetRev) {
      targetRev.response = text;
      addToast('Response posted successfully to the public experience directory.', 'success');
      setReviewResponses({ ...reviewResponses, [revId]: '' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* 1. INSTITUTE DASHBOARD */}
      {currentView === 'inst-dashboard' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Cover card */}
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-xl">
            <div className="flex gap-4 items-center">
              <img src={institute.logo} alt={institute.name} className="w-14 h-14 rounded-2xl object-cover bg-white" />
              <div>
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Institution Administration Panel</span>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{institute.name}</h1>
                <p className="text-xs text-slate-300">Boston HQ Campus • Established {institute.established}</p>
              </div>
            </div>
            <button
              onClick={() => setView('inst-profile')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow transition cursor-pointer"
            >
              Configure Public Profile
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">Total Enrolled</span>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{institute.studentsCount.toLocaleString()}</p>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">Active Programs</span>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{courseList.length}</p>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">Pending Applications</span>
              <p className="text-2xl font-extrabold text-amber-600 mt-1">
                {applications.filter(a => a.instituteId === institute.id && a.status === 'Pending').length}
              </p>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">Average Rating Score</span>
              <p className="text-2xl font-extrabold text-slate-900 mt-1 flex items-center gap-1.5">
                {institute.rating} <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              </p>
            </div>
          </div>

          {/* Core Dashboard Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-slate-900">Recent Pending Applications</h3>
                <button onClick={() => setView('inst-applications')} className="text-xs font-semibold text-blue-600 hover:underline">
                  Open Applications Table
                </button>
              </div>

              {applications.filter(a => a.instituteId === institute.id && a.status === 'Pending').length === 0 ? (
                <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50">
                  <span className="text-xs text-slate-500">Your pending queue is empty! Beautiful.</span>
                </div>
              ) : (
                <div className="space-y-3">
                  {applications.filter(a => a.instituteId === institute.id && a.status === 'Pending').slice(0, 2).map((app) => (
                    <div key={app.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{app.studentName}</h4>
                        <p className="text-[10px] text-slate-400">Course: {app.courseName} • Submitted {app.dateSubmitted}</p>
                      </div>
                      <button
                        onClick={() => setView('inst-applications')}
                        className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-600 cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Analytics Conversion Table */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">Weekly Traffic Snapshot</h3>
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex justify-between items-center">
                    <span>Directory Views</span>
                    <span className="font-bold text-slate-900">1,248</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Application Ratio</span>
                    <span className="font-bold text-emerald-600">5.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Conversion</span>
                    <span className="font-bold text-slate-900">12 Days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. INSTITUTE PROFILE EDIT FORM */}
      {currentView === 'inst-profile' && (
        <form onSubmit={handleProfileSave} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 max-w-3xl mx-auto animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Institute Profile Editor</h1>
            <p className="text-slate-500 text-xs mt-1">This information is synchronized and published to the public explore directories in real-time.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">Institute Name</label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">Campus Location</label>
              <input
                type="text"
                required
                value={profileForm.location}
                onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">Tuition Fee Range</label>
              <input
                type="text"
                required
                value={profileForm.feesRange}
                onChange={(e) => setProfileForm({ ...profileForm, feesRange: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">Established Year</label>
              <input
                type="number"
                required
                value={profileForm.established}
                onChange={(e) => setProfileForm({ ...profileForm, established: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-400 uppercase">Brief Description</label>
            <textarea
              rows={4}
              required
              value={profileForm.description}
              onChange={(e) => setProfileForm({ ...profileForm, description: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow cursor-pointer"
          >
            Save Public Changes
          </button>
        </form>
      )}

      {/* 3. MANAGE COURSES */}
      {currentView === 'inst-courses' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Manage Course Offerings</h1>
              <p className="text-slate-500 text-xs mt-1">Publish or archive programs matching current board requirements.</p>
            </div>
            <button
              onClick={() => setShowAddCourse(!showAddCourse)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs transition cursor-pointer flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Launch New Course
            </button>
          </div>

          {/* Add Course Form */}
          {showAddCourse && (
            <form onSubmit={handleAddCourse} className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-4">
              <h3 className="text-xs font-bold text-slate-800">New Program Configuration</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase font-semibold">Course Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Master of Business Administration"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase font-semibold">Duration</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2 Years"
                    value={newCourse.duration}
                    onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase font-semibold">Total Tuition fees ($)</label>
                  <input
                    type="number"
                    required
                    value={newCourse.fees}
                    onChange={(e) => setNewCourse({ ...newCourse, fees: Number(e.target.value) })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase font-semibold">Available Seats</label>
                  <input
                    type="number"
                    required
                    value={newCourse.seats}
                    onChange={(e) => setNewCourse({ ...newCourse, seats: Number(e.target.value) })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Course Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detail the module structure, target career opportunities, and preparatory requirements..."
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow"
              >
                Launch Course
              </button>
            </form>
          )}

          <div className="space-y-4">
            {courseList.map((course) => (
              <div key={course.id} className="p-5 bg-white border border-slate-200 rounded-2xl flex justify-between items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">{course.delivery}</span>
                  <h4 className="text-base font-bold text-slate-900">{course.title}</h4>
                  <p className="text-xs text-slate-400">Duration: {course.duration} • Fee: ${course.fees.toLocaleString()} • Seats: {course.seats}</p>
                </div>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
                  className="p-2 border border-red-100 hover:bg-red-50 text-red-600 rounded-xl transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. ADMISSIONS CONTROL */}
      {currentView === 'inst-admissions' && (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admissions Intakes</h1>
            <p className="text-slate-500 text-xs mt-1">Configure active recruitment cycles and direct admission criteria.</p>
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-800 block">Cycle Selection</span>
            <div className="grid grid-cols-2 gap-4">
              <label className="p-4 border rounded-2xl flex items-center justify-between cursor-pointer">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Fall Intake</h4>
                  <p className="text-[10px] text-slate-400">Starts September 1st</p>
                </div>
                <input
                  type="checkbox"
                  checked={intakes.fall}
                  onChange={(e) => setIntakes({ ...intakes, fall: e.target.checked })}
                  className="text-blue-600 rounded focus:ring-0"
                />
              </label>

              <label className="p-4 border rounded-2xl flex items-center justify-between cursor-pointer">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Spring Intake</h4>
                  <p className="text-[10px] text-slate-400">Starts February 15th</p>
                </div>
                <input
                  type="checkbox"
                  checked={intakes.spring}
                  onChange={(e) => setIntakes({ ...intakes, spring: e.target.checked })}
                  className="text-blue-600 rounded focus:ring-0"
                />
              </label>
            </div>

            <div className="space-y-1 pt-4">
              <label className="text-[10px] text-slate-400 uppercase font-semibold">Minimum Eligibility Requirements</label>
              <textarea
                rows={4}
                value={intakes.criteria}
                onChange={(e) => setIntakes({ ...intakes, criteria: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none resize-none"
              />
            </div>

            <button
              onClick={() => addToast('Admission cycles and criteria updated successfully.', 'success')}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow cursor-pointer"
            >
              Update Admission Matrix
            </button>
          </div>
        </div>
      )}

      {/* 5. FACULTY CONFIGURATION */}
      {currentView === 'inst-faculty' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
          {/* Append Faculty Form */}
          <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Add Faculty Member</h3>
            <form onSubmit={handleAddFaculty} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Faculty Name</label>
                <input
                  type="text"
                  placeholder="Prof. Alistair Cook"
                  value={newFac.name}
                  onChange={(e) => setNewFac({ ...newFac, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Role / Subject</label>
                <input
                  type="text"
                  placeholder="Lecturer, Quantitative Economics"
                  value={newFac.role}
                  onChange={(e) => setNewFac({ ...newFac, role: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Qualifications</label>
                <input
                  type="text"
                  placeholder="Ph.D. Economics, Cambridge University"
                  value={newFac.qualification}
                  onChange={(e) => setNewFac({ ...newFac, qualification: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition cursor-pointer shadow-sm"
              >
                Approve Faculty Link
              </button>
            </form>
          </div>

          {/* List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Listed Faculty Members ({facList.length})</h3>
            <div className="space-y-3">
              {facList.map((fac) => (
                <div key={fac.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center gap-4">
                  <div className="flex gap-4 items-center">
                    <img src={fac.image} alt={fac.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{fac.name}</h4>
                      <p className="text-[10px] text-blue-600 font-semibold">{fac.role}</p>
                      <p className="text-[10px] text-slate-400">{fac.qualification}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setFacList(facList.filter(f => f.id !== fac.id));
                      addToast('Faculty member unlinked.', 'warning');
                    }}
                    className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. GALLERY ADMIN */}
      {currentView === 'inst-gallery' && (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Campus Gallery Manager</h1>
            <p className="text-slate-500 text-xs mt-1">Append high resolution campus landscape or classroom laboratory photographs.</p>
          </div>

          <form onSubmit={handleAddGalleryImage} className="flex gap-2">
            <input
              type="url"
              placeholder="Paste high-res Unsplash CDN URL..."
              required
              value={newGalleryUrl}
              onChange={(e) => setNewGalleryUrl(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition cursor-pointer"
            >
              Append Image
            </button>
          </form>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
            {gallery.map((img, idx) => (
              <div key={idx} className="relative h-28 bg-slate-100 rounded-xl overflow-hidden group">
                <img src={img} alt="Campus view" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setGallery(gallery.filter((_, gIdx) => gIdx !== idx));
                    addToast('Campus image deleted.', 'warning');
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black text-white rounded-lg opacity-0 group-hover:opacity-100 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. REVIEWS & STUDENT FEEDBACKS */}
      {currentView === 'inst-reviews' && (
        <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Manage Student Experience Reviews</h1>
            <p className="text-slate-500 text-xs mt-1">Compose formal administrator answers regarding student feedback.</p>
          </div>

          <div className="space-y-4">
            {institute.reviews.map((rev) => (
              <div key={rev.id} className="p-5 border border-slate-200 rounded-2xl bg-white space-y-4 shadow-sm">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-3 items-center">
                    <img src={rev.userAvatar} alt={rev.userName} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{rev.userName}</h4>
                      <p className="text-[10px] text-slate-400">{rev.date} • {rev.courseName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded text-[10px] font-bold text-amber-700">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span>{rev.rating}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 italic">"{rev.comment}"</p>

                {rev.response ? (
                  <div className="p-4 bg-blue-50/30 border border-blue-100 rounded-xl space-y-1">
                    <span className="text-[10px] font-bold text-blue-600 block">Our Administrative Answer</span>
                    <p className="text-xs text-slate-600 italic">"{rev.response}"</p>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type official administrator response..."
                      value={reviewResponses[rev.id] || ''}
                      onChange={(e) => setReviewResponses({ ...reviewResponses, [rev.id]: e.target.value })}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleReviewReply(rev.id)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer transition"
                    >
                      Reply Publicly
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. STUDENT APPLICATIONS CONTROL BOARD */}
      {currentView === 'inst-applications' && (
        <div className="space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Student Applications Table</h1>
            <p className="text-slate-500 text-xs mt-1">Review portfolios, check high-school certificates, and set admissions statuses.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                    <th className="p-4">App ID</th>
                    <th className="p-4">Student</th>
                    <th className="p-4">Program Applied</th>
                    <th className="p-4">Documents</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {applications.filter(a => a.instituteId === institute.id).map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50/50 transition">
                      <td className="p-4 font-mono font-bold text-slate-400">#{app.id}</td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{app.studentName}</div>
                        <div className="text-[10px] text-slate-400">{app.studentEmail}</div>
                      </td>
                      <td className="p-4 font-semibold text-slate-800">{app.courseName}</td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1">
                          {app.docsUploaded.map((doc, dIdx) => (
                            <span key={dIdx} className="inline-flex items-center gap-1 text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">
                              <FileText className="w-3 h-3" /> {doc}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant={app.status === 'Approved' ? 'success' : app.status === 'Pending' ? 'accent' : 'primary'}>
                          {app.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-right">
                        {app.status === 'Pending' || app.status === 'In Review' ? (
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => {
                                onUpdateApplicationStatus(app.id, 'Approved', 'We are pleased to inform you that your profile satisfies our intake quota. Welcome!');
                                addToast('Application approved successfully!', 'success');
                              }}
                              className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition cursor-pointer"
                              title="Approve"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                onUpdateApplicationStatus(app.id, 'Rejected', 'Unfortunately, our quotas are saturated. We wish you success in future.');
                                addToast('Application declined.', 'warning');
                              }}
                              className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition cursor-pointer"
                              title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">Processed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 9. DETAILED ANALYTICS MODULE */}
      {currentView === 'inst-analytics' && (
        <div className="space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Institutional Analytics</h1>
            <p className="text-slate-500 text-xs mt-1">Review student inquiry patterns, geographics, and enrollment conversion schedules.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-800">Traffic Source Regions</span>
              <div className="space-y-3.5 text-xs text-slate-600 pt-2">
                <div className="flex justify-between">
                  <span>North America</span>
                  <span className="font-bold text-slate-900">45%</span>
                </div>
                <div className="flex justify-between">
                  <span>Europe & Central Asia</span>
                  <span className="font-bold text-slate-900">28%</span>
                </div>
                <div className="flex justify-between">
                  <span>Latin America & APAC</span>
                  <span className="font-bold text-slate-900">27%</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-800">Conversion Progression</span>
              <div className="space-y-3.5 text-xs text-slate-600 pt-2">
                <div className="flex justify-between">
                  <span>Inquiry to Application</span>
                  <span className="font-bold text-slate-900">12.4%</span>
                </div>
                <div className="flex justify-between">
                  <span>Approval Ratio</span>
                  <span className="font-bold text-slate-900">38.2%</span>
                </div>
                <div className="flex justify-between">
                  <span>Enrollment Acceptance</span>
                  <span className="font-bold text-slate-900">82.0%</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-800">Enrollment Growth</span>
              <div className="space-y-3.5 text-xs text-slate-600 pt-2">
                <div className="flex justify-between">
                  <span>Growth Rate Q1-Q2</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> +14.8%</span>
                </div>
                <div className="flex justify-between">
                  <span>Target Quota Match</span>
                  <span className="font-bold text-slate-900">92%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
