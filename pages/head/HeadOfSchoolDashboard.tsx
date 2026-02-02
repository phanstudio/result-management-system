
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { apiGetClasses, apiGetStudentsByClass, apiGetSubjects, apiGetResultsByStudent, apiGetCommentByStudent, apiUpdateComment } from '../../services/mockApiService';
import { Class, Student, Subject, Result, Comment, UserRole } from '../../types';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import Modal from '../../components/ui/Modal';
import { Edit } from 'lucide-react';
import StudentProfile from '../student/StudentProfile';

interface BroadsheetData {
    student: Student;
    results: Record<string, number | null>;
    comment: Comment | null;
}

const HeadOfSchoolDashboard: React.FC<{ activeSection: string }> = ({ activeSection }) => {
    const { user } = useAuth();
    const [classes, setClasses] = useState<Class[]>([]);
    const [selectedClass, setSelectedClass] = useState<string>('');
    const [broadsheet, setBroadsheet] = useState<BroadsheetData[]>([]);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [loading, setLoading] = useState(false);
    const [isCommentModalOpen, setCommentModalOpen] = useState(false);
    const [isProfileModalOpen, setProfileModalOpen] = useState(false);
    const [selectedStudentData, setSelectedStudentData] = useState<BroadsheetData | null>(null);
    const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
    const [currentComment, setCurrentComment] = useState({ classTeacher: '', hos: '' });

    useEffect(() => {
        const fetchClasses = async () => {
            const fetchedClasses = await apiGetClasses();
            setClasses(fetchedClasses);
            if (fetchedClasses.length > 0) {
                setSelectedClass(fetchedClasses[0].id);
            }
        };
        fetchClasses();
    }, []);

    const fetchData = useCallback(async () => {
        if (!selectedClass) return;
        setLoading(true);

        const [fetchedSubjects, fetchedStudents] = await Promise.all([
            apiGetSubjects(),
            apiGetStudentsByClass(selectedClass),
        ]);
        setSubjects(fetchedSubjects);

        const broadsheetData: BroadsheetData[] = [];
        for (const student of fetchedStudents) {
            const [studentResults, studentComment] = await Promise.all([
                apiGetResultsByStudent(student.id),
                apiGetCommentByStudent(student.id)
            ]);
            
            const resultsMap: Record<string, number | null> = {};
            fetchedSubjects.forEach(subject => {
                const result = studentResults.find(r => r.subjectId === subject.id);
                resultsMap[subject.id] = result ? (result.ca1Score || 0) + (result.ca2Score || 0) + (result.examScore || 0) : null;
            });

            broadsheetData.push({ student, results: resultsMap, comment: studentComment || null });
        }

        setBroadsheet(broadsheetData);
        setLoading(false);
    }, [selectedClass]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);
    
    const openCommentModal = (data: BroadsheetData) => {
        setSelectedStudentData(data);
        setCurrentComment({
            classTeacher: data.comment?.classTeacherComment || '',
            hos: data.comment?.headOfSchoolComment || ''
        });
        setCommentModalOpen(true);
    };

    const openProfileModal = (studentId: string) => {
        setSelectedStudentId(studentId);
        setProfileModalOpen(true);
    };

    const handleSaveComment = async () => {
        if (!selectedStudentData) return;
        await apiUpdateComment(selectedStudentData.student.id, currentComment.classTeacher, currentComment.hos);
        setCommentModalOpen(false);
        fetchData(); // Refresh data
    };

    if (activeSection !== 'broadsheets') return null;

    return (
        <Card title="View Broadsheets">
            <div className="mb-6">
                <label htmlFor="class-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Select Class</label>
                <select id="class-select" value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="mt-1 block w-full md:w-1/3 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600">
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
            </div>
            {loading ? <Spinner /> : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white dark:bg-gray-800">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Student Name</th>
                                {subjects.map(s => <th key={s.id} className="py-3 px-6 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">{s.name}</th>)}
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Edit HOS Comment</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {broadsheet.map(data => (
                                <tr key={data.student.id}>
                                    <td className="py-4 px-6 whitespace-nowrap">
                                        <button onClick={() => openProfileModal(data.student.id)} className="text-indigo-600 hover:underline font-medium">
                                            {data.student.name}
                                        </button>
                                    </td>
                                    {subjects.map(s => <td key={s.id} className="py-4 px-6 whitespace-nowrap text-center">{data.results[s.id] ?? '-'}</td>)}
                                    <td className="py-4 px-6 text-center">
                                        <button onClick={() => openCommentModal(data)} className="text-indigo-600 hover:text-indigo-900"><Edit size={18}/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
             <Modal isOpen={isCommentModalOpen} onClose={() => setCommentModalOpen(false)} title={`Comments for ${selectedStudentData?.student.name}`}>
                <div>
                    <label htmlFor="ct-comment" className="block text-sm font-medium">Class Teacher's Comment</label>
                    <textarea 
                        id="ct-comment" 
                        rows={3}
                        className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:border-gray-600"
                        value={currentComment.classTeacher}
                        onChange={e => setCurrentComment(prev => ({...prev, classTeacher: e.target.value}))}
                        disabled={true}
                    />
                </div>
                <div className="mt-4">
                    <label htmlFor="hos-comment" className="block text-sm font-medium">Head of School's Comment</label>
                    <textarea 
                        id="hos-comment" 
                        rows={3}
                        className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:border-gray-600"
                        value={currentComment.hos}
                        onChange={e => setCurrentComment(prev => ({...prev, hos: e.target.value}))}
                        disabled={user?.role !== UserRole.HEAD_OF_SCHOOL && user?.role !== UserRole.ADMIN}
                    />
                </div>
                <div className="mt-4 flex justify-end">
                    <button onClick={handleSaveComment} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Save Comment</button>
                </div>
            </Modal>

            <Modal isOpen={isProfileModalOpen} onClose={() => setProfileModalOpen(false)} title="Student Profile">
                {selectedStudentId && <StudentProfile studentId={selectedStudentId} />}
            </Modal>
        </Card>
    );
};

export default HeadOfSchoolDashboard;