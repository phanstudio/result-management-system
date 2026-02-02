// FIX: Import React to use React.ComponentType
import React from 'react';
import { UserRole } from './types';
import { Users, FileText, BarChart2, BookUser, Shield } from 'lucide-react';

export const NAV_LINKS: Record<UserRole, { name: string; icon: React.ComponentType<any>; section: string }[]> = {
  [UserRole.ADMIN]: [
    { name: 'Dashboard', icon: BarChart2, section: 'dashboard' },
    { name: 'User Management', icon: Users, section: 'users' },
    { name: 'Result Entry', icon: FileText, section: 'result-entry' },
    { name: 'View Broadsheets', icon: Shield, section: 'broadsheets' },
  ],
  [UserRole.SUBJECT_TEACHER]: [
    { name: 'Dashboard', icon: BarChart2, section: 'dashboard' },
    { name: 'Result Entry', icon: FileText, section: 'result-entry' },
  ],
  [UserRole.CLASS_TEACHER]: [
    { name: 'Dashboard', icon: BarChart2, section: 'dashboard' },
    { name: 'Broadsheet', icon: BookUser, section: 'broadsheet' },
    { name: 'Result Entry', icon: FileText, section: 'result-entry' },
  ],
  [UserRole.HEAD_OF_SCHOOL]: [
    { name: 'Dashboard', icon: BarChart2, section: 'dashboard' },
    { name: 'View Broadsheets', icon: Shield, section: 'broadsheets' },
  ],
  [UserRole.PARENT]: [
    { name: 'My Children', icon: Users, section: 'children' },
  ],
  [UserRole.STUDENT]: [],
};