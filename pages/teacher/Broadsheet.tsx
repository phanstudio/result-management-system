
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { apiGetStudentsByClass, apiGetSubjects, apiGetResultsByStudent, apiGetCommentByStudent, apiUpdateComment } from '../../services/mockApiService';
import { Student, Subject, Result, Comment, UserRole } from '../../types';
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

const Broadsheet: React.FC = () => {
    const { user } = useAuth();
    const [broadsheet, setBroadsheet] = useState<BroadsheetData[]>([]);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [loading, setLoading] = useState(false);
    const [isCommentModalOpen, setCommentModalOpen] = useState(false);
    const [isProfileModalOpen, setProfileModalOpen] = useState(false);
    const [selectedStudentData, setSelectedStudentData] = useState<BroadsheetData | null>(null);
    const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
    const [currentComment, setCurrentComment] = useState({ classTeacher: '', hos: '' });

    const classId = user?.classId;

    const fetchData = useCallback(async () => {
        if (!classId) return;
        setLoading(true);

        const [fetchedSubjects, fetchedStudents] = await Promise.all([
            apiGetSubjects(),
            apiGetStudentsByClass(classId),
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

            broadsheetData.push({
                student,
                results: resultsMap,
                comment: studentComment || null
            });
        }

        setBroadsheet(broadsheetData);
        setLoading(false);
    }, [classId]);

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
        
        await apiUpdateComment(
            selectedStudentData.student.id,
            currentComment.classTeacher,
            currentComment.hos
        );
        
        setCommentModalOpen(false);
        fetchData(); // Refresh data
    };

    if (loading) return <Card><Spinner /></Card>;
    if (!classId) return <Card title="Broadsheet"><p>You are not assigned to a class.</p></Card>;
    
    return (
        <Card title={`Broadsheet for Class`}>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white dark:bg-gray-800">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Student Name</th>
                            {subjects.map(s => <th key={s.id} className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">{s.name}</th>)}
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Class Teacher Comment</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">HOS Comment</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Edit Comment</th>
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
                                <td className="py-4 px-6 text-sm italic text-gray-500 truncate max-w-xs">{data.comment?.classTeacherComment}</td>
                                <td className="py-4 px-6 text-sm italic text-gray-500 truncate max-w-xs">{data.comment?.headOfSchoolComment}</td>
                                <td className="py-4 px-6">
                                    <button onClick={() => openCommentModal(data)} className="text-indigo-600 hover:text-indigo-900"><Edit size={18}/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isCommentModalOpen} onClose={() => setCommentModalOpen(false)} title={`Comments for ${selectedStudentData?.student.name}`}>
                <div>
                    <label htmlFor="ct-comment" className="block text-sm font-medium">Class Teacher's Comment</label>
                    <textarea 
                        id="ct-comment" 
                        rows={3}
                        className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:border-gray-600"
                        value={currentComment.classTeacher}
                        onChange={e => setCurrentComment(prev => ({...prev, classTeacher: e.target.value}))}
                        disabled={user?.role !== UserRole.CLASS_TEACHER}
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
                        disabled={true}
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

export default Broadsheet;