import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AIChatFloatingButton } from './components/common/AIChatFloatingButton';

// Pages
import { HomePage } from './pages/HomePage';
import { InstitutesPage } from './pages/InstitutesPage';
import { InstituteDetailsPage } from './pages/InstituteDetailsPage';
import { CoursesPage } from './pages/CoursesPage';
import { ComparePage } from './pages/ComparePage';
import { SavedPage } from './pages/SavedPage';
import { RecommendationPage } from './pages/RecommendationPage';
import { AuthPage } from './pages/AuthPage';
import { AdminPage } from './pages/AdminPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { EducationUpdatesPage } from './pages/EducationUpdatesPage';

const MainRouter: React.FC = () => {
  const { currentRoute } = useApp();

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage />;
      case '/institutes':
        return <InstitutesPage />;
      case '/institute':
        return <InstituteDetailsPage />;
      case '/courses':
        return <CoursesPage />;
      case '/compare':
        return <ComparePage />;
      case '/scholarships':
        return <ScholarshipsPage />;
      case '/updates':
        return <EducationUpdatesPage />;
      case '/saved':
        return <SavedPage />;
      case '/recommendation':
        return <RecommendationPage />;
      case '/login':
        return <AuthPage initialMode="login" />;
      case '/signup':
        return <AuthPage initialMode="signup" />;
      case '/admin':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#263129] font-sans flex flex-col justify-between antialiased">
      <div>
        <Navbar />
        <main className="w-full">
          {renderPage()}
        </main>
      </div>

      <div>
        <Footer />
      </div>

      <AIChatFloatingButton />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}

export default App;
