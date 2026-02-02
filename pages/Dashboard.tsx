
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { UserRole } from '../types';
import { NAV_LINKS } from '../constants';
import AdminDashboard from './admin/AdminDashboard';
import ParentDashboard from './parent/ParentDashboard';
import TeacherDashboard from './teacher/TeacherDashboard';
import HeadOfSchoolDashboard from './head/HeadOfSchoolDashboard';
import WelcomeDashboard from './WelcomeDashboard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (user) {
      const defaultSection = NAV_LINKS[user.role][0]?.section || 'dashboard';
      setActiveSection(defaultSection);
    }
  }, [user]);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };
  
  if (!user) return null;

  const renderContent = () => {
    if (activeSection === 'dashboard') return <WelcomeDashboard />;

    switch (user.role) {
      case UserRole.ADMIN:
        return <AdminDashboard activeSection={activeSection} />;
      case UserRole.PARENT:
        return <ParentDashboard />;
      case UserRole.SUBJECT_TEACHER:
      case UserRole.CLASS_TEACHER:
        return <TeacherDashboard activeSection={activeSection} />;
      case UserRole.HEAD_OF_SCHOOL:
        return <HeadOfSchoolDashboard activeSection={activeSection} />;
      default:
        return <div className="p-6">Welcome! Your dashboard is under construction.</div>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} isOpen={isSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={toggleSidebar}/>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900">
          <div className="container mx-auto px-6 py-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
