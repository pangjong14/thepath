import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Institute, Review, User, StandaloneScholarship, EducationUpdate, NagalandDistrict, SearchStat } from '../types';
import { INSTITUTES, SKILL_CATEGORIES, REVIEWS, SCHOLARSHIPS, EDUCATION_UPDATES, NAGALAND_DISTRICTS } from '../data/mockData';

interface AppContextType {
  institutes: Institute[];
  reviews: Review[];
  scholarships: StandaloneScholarship[];
  educationUpdates: EducationUpdate[];
  districts: NagalandDistrict[];
  usersList: User[];
  searchStatsList: SearchStat[];
  savedIds: string[];
  compareIds: string[];
  currentUser: User | null;
  currentRoute: string;
  routeParams: Record<string, string>;
  
  // Navigation
  navigateTo: (route: string, params?: Record<string, string>) => void;
  
  // Favorites & Compare
  toggleSaveInstitute: (id: string) => void;
  isSaved: (id: string) => boolean;
  clearSaved: () => void;
  toggleCompareInstitute: (id: string) => void;
  isCompared: (id: string) => boolean;
  clearCompare: () => void;
  
  // Auth
  login: (email: string, role?: 'student' | 'admin') => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  
  // Admin & CRUD Data management
  addInstitute: (inst: Omit<Institute, 'id'>) => void;
  updateInstitute: (id: string, instData: Partial<Institute>) => void;
  deleteInstitute: (id: string) => void;
  
      
  addReview: (review: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => void;
  deleteReview: (id: string) => void;

  addScholarship: (scholarship: Omit<StandaloneScholarship, 'id'>) => void;
  updateScholarship: (id: string, schData: Partial<StandaloneScholarship>) => void;
  deleteScholarship: (id: string) => void;

  addEducationUpdate: (update: Omit<EducationUpdate, 'id'>) => void;
  updateEducationUpdate: (id: string, updateData: Partial<EducationUpdate>) => void;
  deleteEducationUpdate: (id: string) => void;

  addDistrict: (district: Omit<NagalandDistrict, 'id'>) => void;
  updateDistrict: (id: string, distData: Partial<NagalandDistrict>) => void;
  deleteDistrict: (id: string) => void;

  updateUserRole: (id: string, role: 'student' | 'admin') => void;
  deleteUser: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load initial institutes from localStorage if valid & Nagaland-focused, otherwise default
  const [institutes, setInstitutes] = useState<Institute[]>(() => {
    try {
      const local = localStorage.getItem('thepath_institutes_v2');
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.some((i: any) => i.state === 'Nagaland' || i.district)) {
          return parsed;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return INSTITUTES;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const local = localStorage.getItem('thepath_reviews_v2');
      if (local) return JSON.parse(local);
    } catch (e) {
      console.error(e);
    }
    return REVIEWS;
  });

  const [scholarships, setScholarships] = useState<StandaloneScholarship[]>(() => {
    try {
      const local = localStorage.getItem('thepath_scholarships');
      if (local) return JSON.parse(local);
    } catch (e) {
      console.error(e);
    }
    return SCHOLARSHIPS;
  });

  const [educationUpdates, setEducationUpdates] = useState<EducationUpdate[]>(() => {
    try {
      const local = localStorage.getItem('thepath_updates');
      if (local) return JSON.parse(local);
    } catch (e) {
      console.error(e);
    }
    return EDUCATION_UPDATES;
  });

  const [districts, setDistricts] = useState<NagalandDistrict[]>(() => {
    try {
      const local = localStorage.getItem('thepath_districts');
      if (local) return JSON.parse(local);
    } catch (e) {
      console.error(e);
    }
    return NAGALAND_DISTRICTS;
  });

  const [usersList, setUsersList] = useState<User[]>([
    { id: 'usr-1', name: 'Tepunokcha Longkumer', email: 'tepunokcha@gmail.com', role: 'student', savedInstituteIds: ['inst-1', 'inst-2'], avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80' },
    { id: 'usr-2', name: 'Amento Swu', email: 'amento.swu@nagaland.edu.in', role: 'student', savedInstituteIds: ['inst-ksc-jotsoma'], avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
    { id: 'usr-admin', name: 'NagaEdu Admin', email: 'admin@thepath.nagaland.gov.in', role: 'admin', savedInstituteIds: [], avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80' }
  ]);

  const [searchStatsList, setSearchStatsList] = useState<SearchStat[]>([
    { id: 'stat-1', searchTerm: 'B.Tech Computer Science Nagaland', count: 3420, category: 'Course', lastSearched: '10 Aug 2025' },
    { id: 'stat-2', searchTerm: 'NIT Nagaland Cutoff & Hostel', count: 2890, category: 'Institute', lastSearched: '10 Aug 2025' },
    { id: 'stat-3', searchTerm: 'Post-Matric ST Scholarship', count: 2450, category: 'Scholarship', lastSearched: '09 Aug 2025' },
    { id: 'stat-4', searchTerm: 'Imperial Coaching Centre', count: 1950, category: 'Institute', lastSearched: '09 Aug 2025' },
    { id: 'stat-5', searchTerm: 'Dimapur Institutes', count: 1640, category: 'District', lastSearched: '08 Aug 2025' },
    { id: 'stat-6', searchTerm: 'B.Sc Nursing CIHSR Dimapur', count: 1210, category: 'Course', lastSearched: '08 Aug 2025' }
  ]);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const local = localStorage.getItem('thepath_saved');
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(id => INSTITUTES.some(i => i.id === id));
          if (valid.length > 0) return valid;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return ['inst-imperial', 'inst-dimapur-computer'];
  });

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const local = localStorage.getItem('thepath_compare');
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(id => INSTITUTES.some(i => i.id === id));
          if (valid.length > 0) return valid;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return ['inst-imperial', 'inst-dimapur-computer'];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const local = localStorage.getItem('thepath_user');
    return local ? JSON.parse(local) : null;
  });

  // Simple Hash-based Router implementation
  const parseHash = () => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === '/') return { route: '/', params: {} };
    
    // Check routes like /institute/inst-1
    const matchInstitute = hash.match(/^\/institute\/([^/]+)$/);
    if (matchInstitute) {
      return { route: '/institute', params: { id: matchInstitute[1] } };
    }
    
    // Check route like /institutes?query=...
    const parts = hash.split('?');
    const baseRoute = parts[0];
    const queryParams: Record<string, string> = {};
    if (parts[1]) {
      new URLSearchParams(parts[1]).forEach((val, key) => {
        queryParams[key] = val;
      });
    }

    return { route: baseRoute, params: queryParams };
  };

  const [routeState, setRouteState] = useState(parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRouteState(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: string, params: Record<string, string> = {}) => {
    let newHash = route;
    if (route === '/institute' && params.id) {
      newHash = `/institute/${params.id}`;
    } else if (Object.keys(params).length > 0) {
      const search = new URLSearchParams(params).toString();
      newHash = `${route}?${search}`;
    }
    window.location.hash = newHash;
    setRouteState({ route, params });
    window.scrollTo(0, 0);
  };

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('thepath_institutes_v2', JSON.stringify(institutes));
  }, [institutes]);

  useEffect(() => {
    localStorage.setItem('thepath_reviews_v2', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('thepath_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('thepath_compare', JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('thepath_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('thepath_user');
    }
  }, [currentUser]);

  // Actions
  const toggleSaveInstitute = (id: string) => {
    setSavedIds(prev => {
      const validPrev = prev.filter(itemId => institutes.some(inst => inst.id === itemId));
      return validPrev.includes(id) 
        ? validPrev.filter(itemId => itemId !== id) 
        : [...validPrev, id];
    });
  };

  const isSaved = (id: string) => savedIds.includes(id);

  const clearSaved = () => setSavedIds([]);

  const toggleCompareInstitute = (id: string) => {
    setCompareIds(prev => {
      const validPrev = prev.filter(itemId => institutes.some(inst => inst.id === itemId));
      if (validPrev.includes(id)) {
        return validPrev.filter(itemId => itemId !== id);
      }
      if (validPrev.length >= 3) {
        alert('You can compare up to 3 institutes at a time. Please remove one from the comparison list first.');
        return validPrev;
      }
      return [...validPrev, id];
    });
  };

  const isCompared = (id: string) => compareIds.includes(id);

  const clearCompare = () => setCompareIds([]);

  // Auth
  const login = (email: string, role: 'student' | 'admin' = 'student') => {
    const name = email.split('@')[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    setCurrentUser({
      id: `usr-${Date.now()}`,
      name: formattedName,
      email,
      role: email.includes('admin') ? 'admin' : role,
      savedInstituteIds: savedIds,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    });
  };

  const signup = (name: string, email: string) => {
    setCurrentUser({
      id: `usr-${Date.now()}`,
      name,
      email,
      role: email.includes('admin') ? 'admin' : 'student',
      savedInstituteIds: savedIds,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // CRUD Data Operations
  const addInstitute = (instData: Omit<Institute, 'id'>) => {
    const newInst: Institute = {
      ...instData,
      id: `inst-${Date.now()}`
    };
    setInstitutes(prev => [newInst, ...prev]);
  };

  const updateInstitute = (id: string, instData: Partial<Institute>) => {
    setInstitutes(prev => prev.map(inst => inst.id === id ? { ...inst, ...instData } : inst));
  };

  const deleteInstitute = (id: string) => {
    setInstitutes(prev => prev.filter(inst => inst.id !== id));
    setSavedIds(prev => prev.filter(sId => sId !== id));
    setCompareIds(prev => prev.filter(cId => cId !== id));
  };




  const addReview = (reviewData: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      helpfulCount: 0
    };
    setReviews(prev => [newReview, ...prev]);

    // Recalculate rating & review count for institute
    setInstitutes(prev => prev.map(inst => {
      if (inst.id === reviewData.instituteId) {
        const instReviews = [...reviews.filter(r => r.instituteId === inst.id), newReview];
        const avg = instReviews.reduce((sum, r) => sum + r.rating, 0) / instReviews.length;
        return {
          ...inst,
          rating: Number(avg.toFixed(1)),
          reviewCount: instReviews.length
        };
      }
      return inst;
    }));
  };

  const deleteReview = (id: string) => {
    setReviews(prev => prev.filter(r => r.id !== id));
  };

  const addScholarship = (schData: Omit<StandaloneScholarship, 'id'>) => {
    const newSch: StandaloneScholarship = {
      ...schData,
      id: `sch-${Date.now()}`
    };
    setScholarships(prev => [newSch, ...prev]);
  };

  const updateScholarship = (id: string, schData: Partial<StandaloneScholarship>) => {
    setScholarships(prev => prev.map(s => s.id === id ? { ...s, ...schData } : s));
  };

  const deleteScholarship = (id: string) => {
    setScholarships(prev => prev.filter(s => s.id !== id));
  };

  const addEducationUpdate = (updateData: Omit<EducationUpdate, 'id'>) => {
    const newUpdate: EducationUpdate = {
      ...updateData,
      id: `up-${Date.now()}`
    };
    setEducationUpdates(prev => [newUpdate, ...prev]);
  };

  const updateEducationUpdate = (id: string, updateData: Partial<EducationUpdate>) => {
    setEducationUpdates(prev => prev.map(u => u.id === id ? { ...u, ...updateData } : u));
  };

  const deleteEducationUpdate = (id: string) => {
    setEducationUpdates(prev => prev.filter(u => u.id !== id));
  };

  const addDistrict = (distData: Omit<NagalandDistrict, 'id'>) => {
    const newDist: NagalandDistrict = {
      ...distData,
      id: `dist-${Date.now()}`
    };
    setDistricts(prev => [...prev, newDist]);
  };

  const updateDistrict = (id: string, distData: Partial<NagalandDistrict>) => {
    setDistricts(prev => prev.map(d => d.id === id ? { ...d, ...distData } : d));
  };

  const deleteDistrict = (id: string) => {
    setDistricts(prev => prev.filter(d => d.id !== id));
  };

  const updateUserRole = (id: string, role: 'student' | 'admin') => {
    setUsersList(prev => prev.map(u => u.id === id ? { ...u, role } : u));
  };

  const deleteUser = (id: string) => {
    setUsersList(prev => prev.filter(u => u.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        institutes,
        reviews,
        scholarships,
        educationUpdates,
        districts,
        usersList,
        searchStatsList,
        savedIds,
        compareIds,
        currentUser,
        currentRoute: routeState.route,
        routeParams: routeState.params,
        navigateTo,
        toggleSaveInstitute,
        isSaved,
        clearSaved,
        toggleCompareInstitute,
        isCompared,
        clearCompare,
        login,
        signup,
        logout,
        addInstitute,
        updateInstitute,
        deleteInstitute,
        addReview,
        deleteReview,
        addScholarship,
        updateScholarship,
        deleteScholarship,
        addEducationUpdate,
        updateEducationUpdate,
        deleteEducationUpdate,
        addDistrict,
        updateDistrict,
        deleteDistrict,
        updateUserRole,
        deleteUser
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
