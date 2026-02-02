
import React from 'react';
import ResultEntry from './ResultEntry';
import Broadsheet from './Broadsheet';

interface TeacherDashboardProps {
  activeSection: string;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ activeSection }) => {
  switch (activeSection) {
    case 'result-entry':
      return <ResultEntry />;
    case 'broadsheet':
      return <Broadsheet />;
    default:
      return null;
  }
};

export default TeacherDashboard;
