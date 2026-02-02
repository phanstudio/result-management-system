
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/ui/Card';
import { BarChart2, Users, FileText } from 'lucide-react';

const WelcomeDashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Welcome, {user?.name}!</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Here's a quick overview of your portal.</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                    <div className="flex items-center">
                        <BarChart2 size={40} />
                        <div className="ml-4">
                            <p className="text-lg font-semibold">Your Role</p>
                            <p className="text-2xl font-bold">{user?.role}</p>
                        </div>
                    </div>
                </Card>
                <Card className="bg-gradient-to-r from-green-500 to-teal-600 text-white">
                    <div className="flex items-center">
                        <Users size={40} />
                        <div className="ml-4">
                            <p className="text-lg font-semibold">Quick Access</p>
                            <p className="text-sm">Use the sidebar to navigate to your sections.</p>
                        </div>
                    </div>
                </Card>
                <Card className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                    <div className="flex items-center">
                        <FileText size={40} />
                        <div className="ml-4">
                            <p className="text-lg font-semibold">Support</p>
                            <p className="text-sm">Contact administration for any issues.</p>
                        </div>
                    </div>
                </Card>
            </div>
            
            <Card className="mt-8">
                <h2 className="text-xl font-semibold">Getting Started</h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                    This is your central hub for all result management tasks. Select an option from the navigation menu on the left to begin.
                </p>
            </Card>
        </div>
    );
}

export default WelcomeDashboard;
