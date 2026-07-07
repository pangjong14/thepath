import React, { useState } from 'react';
import { 
  Building, ShieldCheck, AlertTriangle, Users, FolderKanban, FileBarChart, 
  Settings, Check, X, ShieldAlert, FileText, Plus, Trash2, Calendar, BookOpen 
} from 'lucide-react';
import { Institute } from '../../types';
import { mockInstitutes } from '../../mockData';
import { Badge } from '../UIElements';

interface AdminScreensProps {
  currentView: string;
  setView: (view: string) => void;
  institutes: Institute[];
  onApproveInstitute: (id: string) => void;
  onRejectInstitute: (id: string) => void;
  addToast: (message: string, type: 'success' | 'warning' | 'error' | 'info') => void;
}

export const AdminScreens: React.FC<AdminScreensProps> = ({
  currentView,
  setView,
  institutes,
  onApproveInstitute,
  onRejectInstitute,
  addToast
}) => {
  // Mock users
  const [userRegistry, setUserRegistry] = useState([
    { id: 'usr-1', name: 'Alex Mercer', email: 'student@thepath.edu', role: 'STUDENT', registered: '2026-06-12', status: 'Active' },
    { id: 'usr-2', name: 'Dr. Evelyn Carter', email: 'admin@valenwood.edu', role: 'INSTITUTE', registered: '2026-05-01', status: 'Active' },
    { id: 'usr-3', name: 'Marc Vance', email: 'marcus@thepath.edu', role: 'ADMIN', registered: '2026-04-10', status: 'Active' },
    { id: 'usr-4', name: 'Suspect User', email: 'spammer@gmail.com', role: 'STUDENT', registered: '2026-07-01', status: 'Blocked' }
  ]);

  // Categories
  const [categories, setCategories] = useState([
    { name: 'Computer Science', count: '18 Courses', status: 'Active' },
    { name: 'Business & Management', count: '12 Courses', status: 'Active' },
    { name: 'Languages', count: '8 Courses', status: 'Active' },
    { name: 'Creative Arts & Design', count: '6 Courses', status: 'Active' },
    { name: 'Vocational', count: '2 Courses', status: 'Active' }
  ]);
  const [newCat, setNewCat] = useState('');

  // Reports
  const [systemReports, setSystemReports] = useState([
    { id: 'rep-1', source: 'alex@gmail.com', type: 'Spam Review', desc: 'A review containing self-promoting commercial links was posted on Valenwood University.', date: '2026-07-06', status: 'Pending' },
    { id: 'rep-2', source: 'Pierre Dubois', type: 'Certificate Error', desc: 'Document verification failed to parse a legal 200KB PDF.', date: '2026-07-05', status: 'Resolved' }
  ]);

  // CMS
  const [blogTitle, setBlogTitle] = useState('');
  const [blogList, setBlogList] = useState([
    { id: 'b-1', title: 'How to Build an Outstanding UX Portfolio in 2026', author: 'Clara Oswald', status: 'Published' },
    { id: 'b-2', title: 'The Rise of Hybrid Classrooms', author: 'Dr. Evelyn Carter', status: 'Published' }
  ]);

  const handleToggleUserStatus = (id: string) => {
    setUserRegistry(userRegistry.map(u => {
      if (u.id === id) {
        const next = u.status === 'Active' ? 'Blocked' : 'Active';
        addToast(`User ${u.name} is now ${next}.`, next === 'Active' ? 'success' : 'warning');
        return { ...u, status: next };
      }
      return u;
    }));
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCat) return;
    setCategories([...categories, { name: newCat, count: '0 Courses', status: 'Active' }]);
    addToast(`"${newCat}" category cataloged.`, 'success');
    setNewCat('');
  };

  const handleResolveReport = (id: string) => {
    setSystemReports(systemReports.map(r => {
      if (r.id === id) {
        addToast('System complaint resolved and closed.', 'success');
        return { ...r, status: 'Resolved' };
      }
      return r;
    }));
  };

  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle) return;
    setBlogList([...blogList, { id: 'blog-' + Date.now(), title: blogTitle, author: 'Super Admin', status: 'Published' }]);
    addToast('Article successfully posted to the public knowledge hubs.', 'success');
    setBlogTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* 1. ADMIN DASHBOARD */}
      {currentView === 'admin-dashboard' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header Banner */}
          <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl text-white flex justify-between items-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 bg-blue-600/10 rounded-full blur-2xl" />
            <div className="relative z-10 space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3" /> System Root Administrator
              </span>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Super Control Center</h1>
              <p className="text-xs text-slate-300">Monitors platform registries, coordinates university approvals, and audits security reports.</p>
            </div>
          </div>

          {/* Core Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">Total Directory Users</span>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{userRegistry.length}</p>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">Pending Approvals</span>
              <p className="text-2xl font-extrabold text-amber-600 mt-1">
                {institutes.filter(i => !i.approved).length}
              </p>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">System Complaints</span>
              <p className="text-2xl font-extrabold text-red-600 mt-1">
                {systemReports.filter(r => r.status === 'Pending').length}
              </p>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl">
              <span className="text-[10px] uppercase text-slate-400 font-bold">Catalog Categories</span>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{categories.length}</p>
            </div>
          </div>

          {/* Approval deck preview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-slate-900">Institute Approvals Deck</h3>
                <button onClick={() => setView('admin-approvals')} className="text-xs font-semibold text-blue-600 hover:underline">
                  Audits Table
                </button>
              </div>

              {institutes.filter(i => !i.approved).length === 0 ? (
                <div className="p-8 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                  <p className="text-xs text-slate-500">All submitted institutes have been verified and processed.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {institutes.filter(i => !i.approved).slice(0, 2).map((inst) => (
                    <div key={inst.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center gap-4">
                      <div className="flex gap-3 items-center">
                        <img src={inst.logo} alt={inst.name} className="w-10 h-10 rounded-xl object-cover" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">{inst.name}</h4>
                          <p className="text-[10px] text-slate-400">{inst.location} • {inst.type}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setView('admin-approvals')}
                        className="p-1 px-3 border border-slate-200 hover:bg-slate-50 rounded-xl text-[10px] font-bold text-slate-700 cursor-pointer"
                      >
                        Verify
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick complaints preview */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">Pending Complaints</h3>
              <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                {systemReports.filter(r => r.status === 'Pending').map((rep) => (
                  <div key={rep.id} className="p-4 space-y-1 hover:bg-slate-50/20 transition">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-800">{rep.type}</span>
                      <span className="text-[9px] text-slate-400 font-mono">#{rep.id}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-normal line-clamp-2">{rep.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. USER REGISTRY DECK */}
      {currentView === 'admin-users' && (
        <div className="space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">User Management Directory</h1>
            <p className="text-slate-500 text-xs mt-1">Audit credentials, adjust user groups, and manage blocklist systems.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                    <th className="p-4">User Details</th>
                    <th className="p-4">User Group</th>
                    <th className="p-4">Registered Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {userRegistry.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition">
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{user.name}</div>
                        <div className="text-[10px] text-slate-400">{user.email}</div>
                      </td>
                      <td className="p-4 font-semibold">{user.role}</td>
                      <td className="p-4 text-slate-500">{user.registered}</td>
                      <td className="p-4">
                        <Badge variant={user.status === 'Active' ? 'success' : 'error'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleToggleUserStatus(user.id)}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-semibold border transition cursor-pointer ${
                            user.status === 'Active'
                              ? 'border-red-200 text-red-600 hover:bg-red-50'
                              : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                          }`}
                        >
                          {user.status === 'Active' ? 'Block Access' : 'Activate User'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. VERIFIED APPROVALS BOARD */}
      {currentView === 'admin-approvals' && (
        <div className="space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Institute Approvals audits</h1>
            <p className="text-slate-500 text-xs mt-1">Review licenses, establish established history, and approve directories listings.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                    <th className="p-4">Academy / School</th>
                    <th className="p-4">Campus Location</th>
                    <th className="p-4">Fees Scope</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {institutes.map((inst) => (
                    <tr key={inst.id} className="hover:bg-slate-50/50 transition">
                      <td className="p-4">
                        <div className="flex gap-3 items-center">
                          <img src={inst.logo} alt={inst.name} className="w-10 h-10 rounded-xl object-cover" />
                          <div>
                            <div className="font-bold text-slate-900">{inst.name}</div>
                            <div className="text-[10px] text-blue-600 font-semibold">{inst.type}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-500">{inst.location}</td>
                      <td className="p-4 font-semibold text-slate-800">{inst.feesRange}</td>
                      <td className="p-4">
                        <Badge variant={inst.approved ? 'success' : 'accent'}>
                          {inst.approved ? 'Verified Public' : 'Pending Review'}
                        </Badge>
                      </td>
                      <td className="p-4 text-right">
                        {!inst.approved ? (
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => {
                                onApproveInstitute(inst.id);
                                addToast(`"${inst.name}" verified and published publicly!`, 'success');
                              }}
                              className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition cursor-pointer"
                              title="Verify"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                onRejectInstitute(inst.id);
                                addToast('Registration query archived.', 'warning');
                              }}
                              className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition cursor-pointer"
                              title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">Processed</span>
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

      {/* 4. CATEGORIES CATALOG MANAGER */}
      {currentView === 'admin-categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
          {/* Create category */}
          <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Launch New Category</h3>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Category Label Name</label>
                <input
                  type="text"
                  placeholder="e.g. Health & Clinical Medicine"
                  required
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer"
              >
                Launch Category
              </button>
            </form>
          </div>

          {/* List categories */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Active Academic Branches</h3>
            <div className="space-y-3">
              {categories.map((cat, idx) => (
                <div key={idx} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{cat.name}</h4>
                    <p className="text-[10px] text-slate-400">{cat.count}</p>
                  </div>
                  <button
                    onClick={() => {
                      setCategories(categories.filter((_, cIdx) => cIdx !== idx));
                      addToast('Category catalog archived.', 'warning');
                    }}
                    className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. SECURITY REPORTS / SYSTEM RESOLVER */}
      {currentView === 'admin-reports' && (
        <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Complaints & Systems Diagnostics</h1>
            <p className="text-slate-500 text-xs mt-1">Audit security errors or verify reports regarding spam ratings.</p>
          </div>

          <div className="space-y-4">
            {systemReports.map((rep) => (
              <div key={rep.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono text-slate-400 block">COMPLAINT-#{rep.id}</span>
                    <h3 className="text-sm font-bold text-slate-900">{rep.type}</h3>
                    <p className="text-[10px] text-slate-400">Filed on {rep.date} by {rep.source}</p>
                  </div>
                  <Badge variant={rep.status === 'Resolved' ? 'success' : 'error'}>
                    {rep.status}
                  </Badge>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed italic">"{rep.desc}"</p>

                {rep.status === 'Pending' && (
                  <button
                    onClick={() => handleResolveReport(rep.id)}
                    className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-bold transition cursor-pointer"
                  >
                    Resolve & Close Ticket
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. CMS PORTAL */}
      {currentView === 'admin-cms' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
          <div className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Write Blog Post</h3>
            <form onSubmit={handleCreateBlog} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-semibold">Post Title</label>
                <input
                  type="text"
                  placeholder="e.g. Navigating language studies in France"
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow"
              >
                Publish Article
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Published Blog Articles</h3>
            <div className="space-y-3">
              {blogList.map((blog) => (
                <div key={blog.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{blog.title}</h4>
                    <p className="text-[10px] text-slate-400">Author: {blog.author}</p>
                  </div>
                  <button
                    onClick={() => {
                      setBlogList(blogList.filter(b => b.id !== blog.id));
                      addToast('Article retracted.', 'warning');
                    }}
                    className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. GLOBAL ADMINISTRATIVE SETTINGS */}
      {currentView === 'admin-settings' && (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">System Preferences</h1>
            <p className="text-slate-500 text-xs mt-1">Audit administrative parameters, backup timers, and security settings.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-3 pb-4">
              <span className="text-xs font-bold text-slate-800">System Status Checks</span>
              <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-1.5">
                <div className="flex justify-between text-xs text-emerald-800 font-bold">
                  <span>Admissions API</span>
                  <span>ONLINE (100% HEALTHY)</span>
                </div>
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <label className="text-[10px] text-slate-400 font-semibold uppercase block">System Backup Schedule</label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs">
                <option>Every 12 Hours (Highly Recommended)</option>
                <option>Daily</option>
                <option>Weekly</option>
              </select>
            </div>

            <button
              onClick={() => addToast('Administrative configurations backup saved.', 'success')}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow cursor-pointer"
            >
              Apply Configurations
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
