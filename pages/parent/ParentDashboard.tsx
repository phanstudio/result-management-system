
import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { apiGetStudentsByIds, apiGetResultsByStudent, apiGetAttendanceByStudent, apiGetClasses } from '../../services/mockApiService';
import { Student, Result, AttendanceRecord, Class } from '../../types';
import ResultView from './ResultView';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import { ArrowLeft, User, BarChart, CalendarCheck } from 'lucide-react';

interface ChildData {
  student: Student;
  results: Result[];
  attendance: AttendanceRecord | null;
  className: string;
}

const ParentDashboard: React.FC = () => {
    const { user } = useAuth();
    const [childrenData, setChildrenData] = useState<ChildData[]>([]);
    const [viewingChildId, setViewingChildId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChildrenData = async () => {
            if (!user?.childIds || user.childIds.length === 0) {
                setLoading(false);
                return;
            }
            
            setLoading(true);

            try {
                const [students, classes] = await Promise.all([
                    apiGetStudentsByIds(user.childIds),
                    apiGetClasses()
                ]);

                const classMap = new Map(classes.map(c => [c.id, c.name]));

                const dataPromises = students.map(async (student) => {
                    const [results, attendance] = await Promise.all([
                        apiGetResultsByStudent(student.id),
                        apiGetAttendanceByStudent(student.id),
                    ]);
                    return {
                        student,
                        results,
                        attendance,
                        className: classMap.get(student.classId) || 'N/A'
                    };
                });

                const fetchedChildrenData = await Promise.all(dataPromises);
                setChildrenData(fetchedChildrenData);

            } catch (error) {
                console.error("Failed to fetch children data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchChildrenData();
    }, [user]);

    const calculateAverageScore = (results: Result[]): number => {
        if (!results || results.length === 0) return 0;
        const totalScores = results.reduce((acc, res) => {
            return acc + (res.ca1Score || 0) + (res.ca2Score || 0) + (res.examScore || 0);
        }, 0);
        return totalScores / results.length;
    };
    
    if (loading) return <Card><Spinner/></Card>

    if (childrenData.length === 0) {
        return <Card title="My Children">No children found for your account.</Card>;
    }

    if (viewingChildId) {
        return (
            <div>
                <button 
                    onClick={() => setViewingChildId(null)} 
                    className="flex items-center mb-4 text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                >
                    <ArrowLeft size={18} className="mr-1" />
                    Back to My Children
                </button>
                <ResultView studentId={viewingChildId} />
            </div>
        );
    }

    return (
        <Card title="My Children's Dashboard">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {childrenData.map(child => {
                    const averageScore = calculateAverageScore(child.results);
                    const attendancePercentage = child.attendance ? (child.attendance.presentDays / child.attendance.totalDays) * 100 : 0;

                    return (
                        <div key={child.student.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 flex flex-col hover:shadow-indigo-200 dark:hover:shadow-indigo-900/40 transition-shadow duration-300">
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="p-3 bg-indigo-100 dark:bg-indigo-800 rounded-full text-indigo-600 dark:text-indigo-200">
                                    <User size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{child.student.name}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{child.className}</p>
                                </div>
                            </div>
                            
                            <div className="space-y-4 my-4 flex-grow">
                                <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                    <div className="flex items-center text-sm font-semibold">
                                        <BarChart size={16} className="mr-2 text-blue-500" />
                                        Overall Performance
                                    </div>
                                    <p className="text-2xl font-bold text-center mt-2">{averageScore.toFixed(1)} <span className="text-sm font-normal text-gray-500">avg score</span></p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                     <div className="flex items-center text-sm font-semibold">
                                        <CalendarCheck size={16} className="mr-2 text-green-500"/>
                                        Attendance
                                    </div>
                                    {child.attendance ? (
                                        <>
                                            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-600 mt-2">
                                                <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${attendancePercentage}%` }}></div>
                                            </div>
                                            <p className="text-right text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">
                                                {child.attendance.presentDays} / {child.attendance.totalDays} days ({attendancePercentage.toFixed(1)}%)
                                            </p>
                                        </>
                                    ) : <p className="text-xs text-gray-500 mt-2">No attendance data</p>}
                                </div>
                            </div>

                            <button
                                onClick={() => setViewingChildId(child.student.id)}
                                className="mt-4 w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                View Detailed Report
                            </button>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default ParentDashboard;