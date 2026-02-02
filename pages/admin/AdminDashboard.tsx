
import React from 'react';
import UserManagement from './UserManagement';
import ResultEntry from '../teacher/ResultEntry';
import HeadOfSchoolDashboard from '../head/HeadOfSchoolDashboard';

interface AdminDashboardProps {
  activeSection: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ activeSection }) => {
  switch (activeSection) {
    case 'users':
      return <UserManagement />;
    case 'result-entry':
      return <ResultEntry />;
    case 'broadsheets':
      return <HeadOfSchoolDashboard activeSection={activeSection} />;
    default:
      return null;
  }
};

export default AdminDashboard;