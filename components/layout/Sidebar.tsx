
import React from 'react';
import { NAV_LINKS } from '../../constants';
import { useAuth } from '../../contexts/AuthContext';
import { BookOpenCheck } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, isOpen }) => {
  const { user } = useAuth();

  if (!user) return null;

  const links = NAV_LINKS[user.role];

  return (
    <aside className={`bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 w-64 min-h-screen fixed lg:relative lg:translate-x-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-200 ease-in-out z-50 shadow-lg lg:shadow-none`}>
      <div className="flex items-center justify-center p-6 border-b border-gray-200 dark:border-gray-700">
        <BookOpenCheck className="text-indigo-600 dark:text-indigo-400 h-8 w-8" />
        <h1 className="ml-3 text-2xl font-bold text-gray-800 dark:text-gray-200">RMS Portal</h1>
      </div>
      <nav className="mt-6">
        {links.map((link) => (
          <a
            key={link.name}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveSection(link.section); }}
            className={`flex items-center py-3 px-6 my-1 transition-colors duration-200 ${
              activeSection === link.section
                ? 'bg-indigo-50 dark:bg-gray-700 text-indigo-700 dark:text-indigo-300 border-r-4 border-indigo-500'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            <link.icon className="h-5 w-5" />
            <span className="mx-4 font-medium">{link.name}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
