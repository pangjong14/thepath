import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Sparkles, MessageSquare, LogOut, ShieldCheck, 
  User, Building, Heart, Bell, Settings, Layers, HelpCircle, KeyRound, Globe
} from 'lucide-react';
import { Institute, Course, Application, UserRole } from './types';
import { mockInstitutes, mockCourses, initialApplications } from './mockData';
import { PublicScreens } from './components/screens/PublicScreens';
import { AuthScreens } from './components/screens/AuthScreens';
import { StudentScreens } from './components/screens/StudentScreens';
import { InstituteScreens } from './components/screens/InstituteScreens';
import { AdminScreens } from './components/screens/AdminScreens';
import { ToastContainer } from './components/UIElements';
import { AICounselorModal } from './components/AICounselorModal';

export default function App() {
  // Master states
  const [userRole, setUserRole] = useState<UserRole>('PUBLIC');
  const [currentUserEmail, setCurrentUserEmail] = useState<string>('');
  const [currentView, setView] = useState<string>('landing');

  // Database lists
  const [institutes, setInstitutes] = useState<Institute[]>(mockInstitutes);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [savedInstitutes, setSavedInstitutes] = useState<string[]>([]);
  
  // Detail selection states
  const [selectedInstId, setSelectedInstId] = useState<string | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  // Floating AI advisor modal
  const [isAiOpen, setIsAiOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'success' | 'warning' | 'error' | 'info' }[]>([]);

  // Open modal on custom event
  useEffect(() => {
    const handleOpenAi = () => setIsAiOpen(true);
    window.addEventListener('open-ai-modal', handleOpenAi);
    return () => window.removeEventListener('open-ai-modal', handleOpenAi);
  }, []);

  const addToast = (message: string, type: 'success' | 'warning' | 'error' | 'info') => {
    const id = 'toast-' + Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auth logins
  const handleLoginSuccess = (role: 'STUDENT' | 'INSTITUTE' | 'ADMIN', email: string) => {
    setUserRole(role);
    setCurrentUserEmail(email);
    if (role === 'STUDENT') {
      setView('student-dashboard');
    } else if (role === 'INSTITUTE') {
      setView('inst-dashboard');
    } else if (role === 'ADMIN') {
      setView('admin-dashboard');
    }
  };

  const handleLogout = () => {
    setUserRole('PUBLIC');
    setCurrentUserEmail('');
    setView('landing');
    addToast('Logged out of session. Come back soon!', 'info');
  };

  // Save/Unsave institutes
  const toggleSaveInstitute = (id: string) => {
    if (savedInstitutes.includes(id)) {
      setSavedInstitutes(savedInstitutes.filter(savedId => savedId !== id));
      addToast('Removed from your saved list.', 'warning');
    } else {
      setSavedInstitutes([...savedInstitutes, id]);
      addToast('Added to your saved collection!', 'success');
    }
  };

  // Action pipeline: student clicks Apply to a Course
  const handleApply = (instId: string, courseId: string) => {
    if (userRole !== 'STUDENT') {
      setView('login');
      addToast('Please login or register a student account to apply to programs.', 'warning');
      return;
    }

    const inst = institutes.find(i => i.id === instId);
    const course = mockCourses.find(c => c.id === courseId);

    if (!inst || !course) {
      addToast('Error resolving course registry values.', 'error');
      return;
    }

    // Check if application already exists
    const exists = applications.some(a => a.studentEmail === currentUserEmail && a.courseId === courseId);
    if (exists) {
      addToast('You have already submitted an active registration request for this course.', 'warning');
      return;
    }

    const newApp: Application = {
      id: 'app-' + (100 + applications.length + 1),
      studentName: 'Alex Mercer',
      studentEmail: currentUserEmail,
      instituteId: instId,
      instituteName: inst.name,
      courseId: courseId,
      courseName: course.title,
      status: 'Pending',
      dateSubmitted: new Date().toISOString().split('T')[0],
      docsUploaded: ['Academic_Transcript.pdf', 'Statement_of_Purpose.pdf'],
      remarks: 'Your transcripts are queued for verification.'
    };

    setApplications([newApp, ...applications]);
    addToast(`Successfully applied to ${course.title}!`, 'success');
    setView('student-applications');
  };

  // Student cancel app
  const handleCancelApplication = (id: string) => {
    setApplications(applications.filter(a => a.id !== id));
  };

  // Institute updates status
  const handleUpdateApplicationStatus = (
    id: string,
    status: 'Pending' | 'Approved' | 'Rejected' | 'In Review',
    remarks: string
  ) => {
    setApplications(applications.map(a => {
      if (a.id === id) {
        return { ...a, status, remarks };
      }
      return a;
    }));
  };

  // Institute details updates
  const handleUpdateInstitute = (updated: Institute) => {
    setInstitutes(institutes.map(i => i.id === updated.id ? updated : i));
  };

  // Admin approves institute
  const handleApproveInstitute = (id: string) => {
    setInstitutes(institutes.map(i => i.id === id ? { ...i, approved: true } : i));
  };

  const handleRejectInstitute = (id: string) => {
    setInstitutes(institutes.filter(i => i.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans antialiased selection:bg-blue-600/10 selection:text-blue-700">
      
      {/* 1. INVESTOR DEMO ROLE SWITCHER TOOLBAR */}
      <div className="bg-slate-950 border-b border-slate-900 px-4 py-2 flex flex-col sm:flex-row justify-between items-center gap-2.5 z-40 relative">
        <div className="flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-amber-500" />
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Investor Deck Simulated Roles</span>
        </div>
        <div className="flex flex-wrap gap-1.5 justify-center">
          <button
            onClick={() => {
              setUserRole('PUBLIC');
              setView('landing');
              addToast('Switched to Visitor Flow.', 'info');
            }}
            className={`px-3 py-1 text-[10px] rounded-lg font-bold transition cursor-pointer ${
              userRole === 'PUBLIC' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            Visitor (Unauth)
          </button>
          <button
            onClick={() => {
              setUserRole('STUDENT');
              setCurrentUserEmail('student@thepath.edu');
              setView('student-dashboard');
              addToast('Simulated login: Alex Mercer (Student)', 'success');
            }}
            className={`px-3 py-1 text-[10px] rounded-lg font-bold transition cursor-pointer ${
              userRole === 'STUDENT' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            Student Portal
          </button>
          <button
            onClick={() => {
              setUserRole('INSTITUTE');
              setCurrentUserEmail('admin@valenwood.edu');
              setView('inst-dashboard');
              addToast('Simulated login: Valenwood Admin (Institute)', 'success');
            }}
            className={`px-3 py-1 text-[10px] rounded-lg font-bold transition cursor-pointer ${
              userRole === 'INSTITUTE' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            Institute Portal
          </button>
          <button
            onClick={() => {
              setUserRole('ADMIN');
              setCurrentUserEmail('super@thepath.gov');
              setView('admin-dashboard');
              addToast('Simulated login: Root Admin (Platform)', 'success');
            }}
            className={`px-3 py-1 text-[10px] rounded-lg font-bold transition cursor-pointer ${
              userRole === 'ADMIN' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            Super Admin
          </button>
        </div>
      </div>

      {/* 2. UNIVERSAL NAVBAR */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/65 px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <button 
            onClick={() => {
              if (userRole === 'PUBLIC') setView('landing');
              else if (userRole === 'STUDENT') setView('student-dashboard');
              else if (userRole === 'INSTITUTE') setView('inst-dashboard');
              else setView('admin-dashboard');
            }} 
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/10">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-extrabold text-slate-950 tracking-tight block leading-none">ThePath</span>
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Ed-Platform</span>
            </div>
          </button>

          {/* Navigation Links depending on Active Role */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            {/* PUBLIC NAVIGATION */}
            {userRole === 'PUBLIC' && (
              <>
                <button onClick={() => setView('explore')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'explore' ? 'text-blue-600' : ''}`}>Explore Directory</button>
                <button onClick={() => setView('events')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'events' ? 'text-blue-600' : ''}`}>Events</button>
                <button onClick={() => setView('blog')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'blog' ? 'text-blue-600' : ''}`}>Knowledge Hubs</button>
                <button onClick={() => setView('about')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'about' ? 'text-blue-600' : ''}`}>About</button>
                <button onClick={() => setView('contact')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'contact' ? 'text-blue-600' : ''}`}>Contact</button>
              </>
            )}

            {/* STUDENT NAVIGATION */}
            {userRole === 'STUDENT' && (
              <>
                <button onClick={() => setView('student-dashboard')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'student-dashboard' ? 'text-blue-600' : ''}`}>Student Hub</button>
                <button onClick={() => setView('student-saved')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'student-saved' ? 'text-blue-600' : ''}`}>Saved Institutes</button>
                <button onClick={() => setView('student-applications')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'student-applications' ? 'text-blue-600' : ''}`}>Admissions Track</button>
                <button onClick={() => setView('student-documents')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'student-documents' ? 'text-blue-600' : ''}`}>Digital Vault</button>
                <button onClick={() => setView('explore')} className="hover:text-blue-600 cursor-pointer flex items-center gap-1 text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                  <Globe className="w-3.5 h-3.5" /> Directory
                </button>
              </>
            )}

            {/* INSTITUTE NAVIGATION */}
            {userRole === 'INSTITUTE' && (
              <>
                <button onClick={() => setView('inst-dashboard')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'inst-dashboard' ? 'text-blue-600' : ''}`}>Center Overview</button>
                <button onClick={() => setView('inst-courses')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'inst-courses' ? 'text-blue-600' : ''}`}>Manage Programs</button>
                <button onClick={() => setView('inst-applications')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'inst-applications' ? 'text-blue-600' : ''}`}>Applications Board</button>
                <button onClick={() => setView('inst-faculty')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'inst-faculty' ? 'text-blue-600' : ''}`}>Faculty Staff</button>
                <button onClick={() => setView('inst-reviews')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'inst-reviews' ? 'text-blue-600' : ''}`}>Reviews</button>
                <button onClick={() => setView('inst-analytics')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'inst-analytics' ? 'text-blue-600' : ''}`}>Analytics</button>
              </>
            )}

            {/* ADMIN NAVIGATION */}
            {userRole === 'ADMIN' && (
              <>
                <button onClick={() => setView('admin-dashboard')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'admin-dashboard' ? 'text-blue-600' : ''}`}>Admin Root</button>
                <button onClick={() => setView('admin-users')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'admin-users' ? 'text-blue-600' : ''}`}>Manage Users</button>
                <button onClick={() => setView('admin-approvals')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'admin-approvals' ? 'text-blue-600' : ''}`}>Verification audits</button>
                <button onClick={() => setView('admin-categories')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'admin-categories' ? 'text-blue-600' : ''}`}>Categories</button>
                <button onClick={() => setView('admin-reports')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'admin-reports' ? 'text-blue-600' : ''}`}>Reports Resolver</button>
                <button onClick={() => setView('admin-cms')} className={`hover:text-blue-600 cursor-pointer ${currentView === 'admin-cms' ? 'text-blue-600' : ''}`}>CMS</button>
              </>
            )}
          </nav>

          {/* User actions */}
          <div className="flex items-center gap-3">
            {userRole === 'PUBLIC' ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setView('login')}
                  className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setView('register')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/10 transition cursor-pointer"
                >
                  Join Us
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                {/* User avatar/pill */}
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/50 p-1.5 pr-3.5 rounded-xl">
                  <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                    {userRole === 'STUDENT' && <User className="w-4 h-4" />}
                    {userRole === 'INSTITUTE' && <Building className="w-4 h-4" />}
                    {userRole === 'ADMIN' && <ShieldCheck className="w-4 h-4" />}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-900 block leading-none">
                      {userRole === 'STUDENT' && 'Alex Mercer'}
                      {userRole === 'INSTITUTE' && 'KICS Admin'}
                      {userRole === 'ADMIN' && 'System Admin'}
                    </span>
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">
                      {userRole}
                    </span>
                  </div>
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="p-2 border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile nav indicator bar (scroller) */}
      <div className="md:hidden bg-slate-50 border-b border-slate-200 overflow-x-auto whitespace-nowrap scrollbar-none px-4 py-2 text-[11px] font-bold text-slate-600 flex gap-4">
        {userRole === 'PUBLIC' && (
          <>
            <button onClick={() => setView('explore')} className="cursor-pointer">Directory</button>
            <button onClick={() => setView('events')} className="cursor-pointer">Events</button>
            <button onClick={() => setView('blog')} className="cursor-pointer">Blogs</button>
            <button onClick={() => setView('about')} className="cursor-pointer">About</button>
            <button onClick={() => setView('contact')} className="cursor-pointer">Contact</button>
          </>
        )}
        {userRole === 'STUDENT' && (
          <>
            <button onClick={() => setView('student-dashboard')} className="cursor-pointer">Overview</button>
            <button onClick={() => setView('student-saved')} className="cursor-pointer">Saved ({savedInstitutes.length})</button>
            <button onClick={() => setView('student-applications')} className="cursor-pointer">Admissions</button>
            <button onClick={() => setView('student-documents')} className="cursor-pointer">Vault</button>
            <button onClick={() => setView('explore')} className="cursor-pointer text-blue-600">Explore</button>
          </>
        )}
        {userRole === 'INSTITUTE' && (
          <>
            <button onClick={() => setView('inst-dashboard')} className="cursor-pointer">Overview</button>
            <button onClick={() => setView('inst-courses')} className="cursor-pointer">Courses</button>
            <button onClick={() => setView('inst-applications')} className="cursor-pointer">Applications</button>
            <button onClick={() => setView('inst-faculty')} className="cursor-pointer">Faculty</button>
            <button onClick={() => setView('inst-reviews')} className="cursor-pointer">Reviews</button>
            <button onClick={() => setView('inst-analytics')} className="cursor-pointer">Analytics</button>
          </>
        )}
        {userRole === 'ADMIN' && (
          <>
            <button onClick={() => setView('admin-dashboard')} className="cursor-pointer">Overview</button>
            <button onClick={() => setView('admin-users')} className="cursor-pointer">Users</button>
            <button onClick={() => setView('admin-approvals')} className="cursor-pointer">Verifications</button>
            <button onClick={() => setView('admin-categories')} className="cursor-pointer">Categories</button>
            <button onClick={() => setView('admin-reports')} className="cursor-pointer">Reports</button>
            <button onClick={() => setView('admin-cms')} className="cursor-pointer">CMS</button>
          </>
        )}
      </div>

      {/* 3. MAIN WORKSPACE SCENARIO CONTROLLER */}
      <main className="flex-1">
        {/* PUBLIC SCREENS CONTAINER */}
        {userRole === 'PUBLIC' && (
          <PublicScreens
            currentView={currentView}
            setView={setView}
            selectedInstId={selectedInstId}
            setSelectedInstId={setSelectedInstId}
            selectedCourseId={selectedCourseId}
            setSelectedCourseId={setSelectedCourseId}
            onApply={handleApply}
            savedInstitutes={savedInstitutes}
            toggleSaveInstitute={toggleSaveInstitute}
            addToast={addToast}
          />
        )}

        {/* AUTH SCREENS */}
        {userRole === 'PUBLIC' && ['login', 'register', 'forgot-password', 'otp-verification'].includes(currentView) && (
          <AuthScreens
            currentView={currentView}
            setView={setView}
            onLoginSuccess={handleLoginSuccess}
            addToast={addToast}
          />
        )}

        {/* STUDENT SCREENS */}
        {userRole === 'STUDENT' && (
          <StudentScreens
            currentView={currentView}
            setView={setView}
            applications={applications.filter(a => a.studentEmail === currentUserEmail)}
            onCancelApplication={handleCancelApplication}
            savedInstitutes={savedInstitutes}
            toggleSaveInstitute={toggleSaveInstitute}
            addToast={addToast}
            studentEmail={currentUserEmail}
          />
        )}

        {/* INSTITUTE SCREENS */}
        {userRole === 'INSTITUTE' && (
          <InstituteScreens
            currentView={currentView}
            setView={setView}
            institute={institutes.find(i => i.id === 'inst-1') || institutes[0]}
            onUpdateInstitute={handleUpdateInstitute}
            applications={applications}
            onUpdateApplicationStatus={handleUpdateApplicationStatus}
            addToast={addToast}
          />
        )}

        {/* ROOT ADMIN SCREENS */}
        {userRole === 'ADMIN' && (
          <AdminScreens
            currentView={currentView}
            setView={setView}
            institutes={institutes}
            onApproveInstitute={handleApproveInstitute}
            onRejectInstitute={handleRejectInstitute}
            addToast={addToast}
          />
        )}
      </main>

      {/* 4. FLOATING CHAT AND MODAL ADVISOR */}
      <AICounselorModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        addToast={addToast}
      />

      {/* 5. GORGEOUS FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-850 mt-16 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <GraduationCap className="w-4.5 h-4.5" />
              </div>
              <span className="text-sm font-extrabold text-white tracking-tight">ThePath</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Discover, compare, and enroll in top-tier colleges, language academies, skill training centers, and vocational bootcamps. Our algorithms fast-track your future.
            </p>
          </div>
          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider text-[10px] mb-4">Admissions Catalogs</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => { setUserRole('PUBLIC'); setView('explore'); }} className="hover:text-white cursor-pointer text-left">Coaching Centers</button></li>
              <li><button onClick={() => { setUserRole('PUBLIC'); setView('explore'); }} className="hover:text-white cursor-pointer text-left">Training Institutes</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider text-[10px] mb-4">Platform Security</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="hover:text-white">Student digital document vault</a></li>
              <li><a href="#" className="hover:text-white">Admissions licensing checks</a></li>
              <li><a href="#" className="hover:text-white">Privacy and student terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider text-[10px] mb-4">AI Counselor</h4>
            <div className="p-4 bg-slate-950/50 border border-slate-800 rounded-2xl space-y-2.5">
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Connect with our unified Gemini educational advisor to align courses, budgets, and career outcomes.
              </p>
              <button
                onClick={() => setIsAiOpen(true)}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-[10px] transition cursor-pointer flex items-center justify-center gap-1 shadow"
              >
                <Sparkles className="w-3.5 h-3.5" /> Launch AI Advisor
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800/80 mt-10 pt-6 text-center text-slate-600 text-[10px] flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© 2026 ThePath Education Inc. All administrative registers locked.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
          </div>
        </div>
      </footer>

      {/* TOAST SYSTEM */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
