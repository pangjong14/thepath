import React, { useState } from 'react';
import { 
  GraduationCap, FileText, Bell, Settings, Heart, Send, CheckCircle, 
  Clock, AlertCircle, Trash2, Plus, UploadCloud, Save, User, ShieldCheck 
} from 'lucide-react';
import { Application, Institute } from '../../types';
import { mockInstitutes } from '../../mockData';
import { Badge } from '../UIElements';

interface StudentScreensProps {
  currentView: string;
  setView: (view: string) => void;
  applications: Application[];
  onCancelApplication: (id: string) => void;
  savedInstitutes: string[];
  toggleSaveInstitute: (id: string) => void;
  addToast: (message: string, type: 'success' | 'warning' | 'error' | 'info') => void;
  studentEmail: string;
}

export const StudentScreens: React.FC<StudentScreensProps> = ({
  currentView,
  setView,
  applications,
  onCancelApplication,
  savedInstitutes,
  toggleSaveInstitute,
  addToast,
  studentEmail
}) => {
  // Profiles
  const [profile, setProfile] = useState({
    name: 'Alex Mercer',
    phone: '+1 (415) 555-8291',
    bio: 'Dedicated software aspirant looking to specialize in Neural Networks, Machine Learning frameworks, and product usability.',
    gpa: '3.82',
    interest: 'Computer Science',
    degree: 'High School Diploma'
  });

  // Docs Vault
  const [docs, setDocs] = useState([
    { id: 'd-1', name: 'Official_High_School_Transcript.pdf', size: '2.4 MB', date: '2026-06-14' },
    { id: 'd-2', name: 'Personal_Statement_Of_Purpose.pdf', size: '1.1 MB', date: '2026-06-20' },
    { id: 'd-3', name: 'IELTS_Test_Certificate_Score_8.0.pdf', size: '1.8 MB', date: '2026-06-25' }
  ]);
  const [newDocName, setNewDocName] = useState('');

  // Notifications
  const [notifs, setNotifs] = useState([
    { id: 'n-1', title: 'Application Approved!', body: 'Apex Design & Tech Institute has approved your slot for UI/UX product design.', date: '2 hours ago', read: false },
    { id: 'n-2', title: 'Document Verified', body: 'Your Official_High_School_Transcript.pdf was verified by Valenwood admissions.', date: '1 day ago', read: true },
    { id: 'n-3', title: 'Scholarship Deadline Approaching', body: 'The Next-Gen Technology Fellowship application closes in 7 days.', date: '3 days ago', read: true }
  ]);

  // Handle doc upload
  const handleDocUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName) return;
    const filePayload = {
      id: 'doc-' + Date.now(),
      name: newDocName.endsWith('.pdf') ? newDocName : `${newDocName}.pdf`,
      size: (Math.random() * 4 + 1).toFixed(1) + ' MB',
      date: new Date().toISOString().split('T')[0]
    };
    setDocs([...docs, filePayload]);
    addToast(`"${filePayload.name}" uploaded successfully!`, 'success');
    setNewDocName('');
  };

  const handleDocDelete = (id: string) => {
    setDocs(docs.filter(d => d.id !== id));
    addToast('Document deleted from secure vaults.', 'warning');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Academic profile updated successfully.', 'success');
  };

  const markAllNotifsRead = () => {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
    addToast('All system alerts marked as read.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* 1. STUDENT DASHBOARD */}
      {currentView === 'student-dashboard' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gradient-to-r from-blue-900 to-blue-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-blue-300 font-bold uppercase tracking-wider">Welcome Back Student Portal</span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Howdy, {profile.name}!</h1>
              <p className="text-xs text-slate-300">Tracks admission approvals, documents verifications, and upcoming events.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setView('student-profile')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl transition cursor-pointer"
              >
                Edit Academic Profile
              </button>
            </div>
          </div>

          {/* Metric widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold">Applications Submitted</span>
                <p className="text-xl font-bold text-slate-900">{applications.length}</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold">Saved Institutes</span>
                <p className="text-xl font-bold text-slate-900">{savedInstitutes.length}</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 font-bold">Verified Documents</span>
                <p className="text-xl font-bold text-slate-900">{docs.length}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Active Applications list */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-slate-900">Submitted Applications</h3>
                <button onClick={() => setView('student-applications')} className="text-xs font-semibold text-blue-600 hover:underline">
                  View Detailed Tracking
                </button>
              </div>

              {applications.length === 0 ? (
                <div className="p-8 text-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50">
                  <GraduationCap className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-500">You have no active admissions applications. Search institutes to apply!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.slice(0, 2).map((app) => {
                    const statusColors = {
                      Pending: 'bg-amber-50 text-amber-700 border-amber-200',
                      'In Review': 'bg-blue-50 text-blue-700 border-blue-200',
                      Approved: 'bg-green-50 text-green-700 border-green-200',
                      Rejected: 'bg-red-50 text-red-700 border-red-200'
                    };

                    return (
                      <div key={app.id} className="p-5 border border-slate-200 rounded-2xl bg-white space-y-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-slate-400">APP-#{app.id}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${statusColors[app.status]}`}>
                              {app.status}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-slate-900">{app.courseName}</h4>
                          <p className="text-xs text-slate-400">{app.instituteName}</p>
                        </div>
                        <div className="text-right flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-50">
                          <span className="text-[10px] text-slate-400 block">Submitted {app.dateSubmitted}</span>
                          <button
                            onClick={() => setView('student-applications')}
                            className="px-3.5 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-xl transition cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Alerts */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-slate-900">Notifications</h3>
                <button onClick={() => setView('student-notifications')} className="text-xs font-semibold text-blue-600 hover:underline">
                  See All
                </button>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                {notifs.slice(0, 3).map((notif) => (
                  <div key={notif.id} className={`p-4 space-y-1 ${!notif.read ? 'bg-blue-50/20' : ''}`}>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                        {!notif.read && <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />} {notif.title}
                      </span>
                      <span className="text-[9px] text-slate-400">{notif.date}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-normal">{notif.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. SAVED INSTITUTES LIST */}
      {currentView === 'student-saved' && (
        <div className="space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Saved Institutes</h1>
            <p className="text-slate-500 text-xs mt-1">Review, compare, and apply to your favorited academies.</p>
          </div>

          {savedInstitutes.length === 0 ? (
            <div className="p-12 text-center border-2 border-dashed border-slate-100 rounded-3xl max-w-md mx-auto space-y-4">
              <Heart className="w-12 h-12 text-slate-300 mx-auto" />
              <div>
                <h3 className="text-base font-bold text-slate-900">No Saved Institutes</h3>
                <p className="text-xs text-slate-400 mt-1">Visit the public explore directory to favorite colleges or centers.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockInstitutes.filter(i => savedInstitutes.includes(i.id)).map((inst) => (
                <div key={inst.id} className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex gap-4">
                  <img src={inst.logo} alt={inst.name} className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1 space-y-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{inst.name}</h4>
                      <p className="text-xs text-slate-400">{inst.location} • {inst.type}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleSaveInstitute(inst.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { setView('student-dashboard'); addToast('Initiating application processes. Check courses!', 'info'); }}
                        className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition"
                      >
                        Apply Online
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. DETAILED APPLICATIONS TRACKING */}
      {currentView === 'student-applications' && (
        <div className="space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Your Course Applications</h1>
            <p className="text-slate-500 text-xs mt-1">Real-time status updates from the respective admission departments.</p>
          </div>

          {applications.length === 0 ? (
            <div className="p-12 text-center border-2 border-dashed border-slate-100 rounded-2xl max-w-md mx-auto">
              <p className="text-xs text-slate-400">You have no active admissions records.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {applications.map((app) => {
                const statusColors = {
                  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
                  'In Review': 'bg-blue-50 text-blue-700 border-blue-200',
                  Approved: 'bg-green-50 text-green-700 border-green-200',
                  Rejected: 'bg-red-50 text-red-700 border-red-200'
                };

                return (
                  <div key={app.id} className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-slate-400">REGISTRATION APP-#{app.id}</span>
                        <h3 className="text-lg font-bold text-slate-900">{app.courseName}</h3>
                        <p className="text-xs text-blue-600 font-semibold">{app.instituteName}</p>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full border font-bold ${statusColors[app.status]}`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100/50 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Admissions Officer Remarks</span>
                      <p className="text-xs text-slate-600 leading-relaxed italic">
                        "{app.remarks || 'Your portfolio or transcript verification is currently queued for automated review.'}"
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between border-t border-slate-100 pt-4 gap-4 text-xs">
                      <span className="text-slate-400">Submitted on <strong className="text-slate-700">{app.dateSubmitted}</strong></span>
                      {app.status === 'Pending' && (
                        <button
                          onClick={() => {
                            onCancelApplication(app.id);
                            addToast('Application retracted successfully.', 'warning');
                          }}
                          className="px-4 py-1.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl font-semibold transition"
                        >
                          Cancel Application
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 4. STUDENT PROFILE EDITOR */}
      {currentView === 'student-profile' && (
        <form onSubmit={handleProfileSave} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 max-w-2xl mx-auto animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Academic Profile</h1>
            <p className="text-slate-500 text-xs mt-1">This profile is dispatched to university registers when applying.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">Legal First Name</label>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">Contact Phone</label>
              <input
                type="text"
                required
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">Current High Degree</label>
              <input
                type="text"
                required
                value={profile.degree}
                onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400 uppercase">GPA / Percentile</label>
              <input
                type="text"
                required
                value={profile.gpa}
                onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-400 uppercase">Objective Statement</label>
            <textarea
              rows={4}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow"
          >
            Save Information
          </button>
        </form>
      )}

      {/* 5. DOCUMENTS SECURE VAULT */}
      {currentView === 'student-documents' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
          {/* Docs upload widget */}
          <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Upload Documents</h3>
            <p className="text-xs text-slate-500">File upload must support both drag-and-drop and manual selection. Files are stored securely.</p>
            
            <form onSubmit={handleDocUpload} className="space-y-4">
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center space-y-2 hover:border-blue-400 transition cursor-pointer relative bg-slate-50/50">
                <UploadCloud className="w-8 h-8 text-slate-400 mx-auto" />
                <span className="text-xs text-slate-700 block font-semibold">Drop PDF Transcript here</span>
                <span className="text-[10px] text-slate-400">Or click to select locally (Max 10MB)</span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => {
                    const name = e.target.files?.[0]?.name;
                    if (name) setNewDocName(name);
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              {newDocName && (
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl space-y-1">
                  <span className="text-[10px] text-blue-500 font-bold block uppercase">Queued File</span>
                  <p className="text-xs text-blue-900 truncate font-semibold">{newDocName}</p>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase">Label Name</label>
                <input
                  type="text"
                  placeholder="e.g. TOEFL_Certificate"
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!newDocName}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl text-xs font-semibold cursor-pointer transition shadow-sm"
              >
                Simulate Vault Upload
              </button>
            </form>
          </div>

          {/* Secure vault logs */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Vaulted PDF Certificates ({docs.length})</h3>
            <div className="space-y-3">
              {docs.map((doc) => (
                <div key={doc.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 truncate max-w-xs">{doc.name}</h4>
                      <p className="text-[10px] text-slate-400">Size: {doc.size} • Vaulted {doc.date}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDocDelete(doc.id)}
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

      {/* 6. NOTIFICATIONS ALERT PANEL */}
      {currentView === 'student-notifications' && (
        <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
              <p className="text-slate-500 text-xs mt-1">Unified alerts regarding registrations and scholarship awards.</p>
            </div>
            <button
              onClick={markAllNotifsRead}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
            >
              Mark all read
            </button>
          </div>

          <div className="space-y-4">
            {notifs.map((notif) => (
              <div
                key={notif.id}
                className={`p-5 rounded-2xl border transition-colors flex gap-4 ${
                  !notif.read ? 'bg-blue-50/25 border-blue-100/60' : 'bg-white border-slate-100'
                }`}
              >
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${!notif.read ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                  <Bell className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-xs font-bold text-slate-900">{notif.title}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{notif.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{notif.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. SETTINGS PANEL */}
      {currentView === 'student-settings' && (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Portal Settings</h1>
            <p className="text-slate-500 text-xs mt-1">Configure profile notifications, communication channels, and secure passwords.</p>
          </div>

          <div className="space-y-4 divide-y divide-slate-100">
            <div className="space-y-3 pb-4">
              <span className="text-xs font-bold text-slate-800">Alert Preferences</span>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-blue-600" />
                <span className="text-xs text-slate-600 font-medium">Email notifications when course application updates</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-blue-600" />
                <span className="text-xs text-slate-600 font-medium">SMS alerts for instant interview schedules</span>
              </label>
            </div>

            <div className="space-y-4 pt-4">
              <span className="text-xs font-bold text-slate-800 block">Security Controls</span>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-semibold block uppercase">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none" />
              </div>
              <button
                type="button"
                onClick={() => addToast('Portal settings and password updated.', 'success')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition"
              >
                Apply Updates
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
