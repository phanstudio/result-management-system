
import React, { useState, useEffect } from 'react';
import {
    apiGetStudentById,
    apiGetResultsByStudent,
    apiGetCommentByStudent,
    apiGetSubjects,
    apiGetAttendanceByStudent,
    apiGetClasses
} from '../../services/mockApiService';
import { Student, Result, Comment, Subject, AttendanceRecord, Class } from '../../types';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import { User as UserIcon, BookOpen, Calendar, MessageSquare } from 'lucide-react';

interface StudentProfileProps {
  studentId: string;
}

const StudentProfile: React.FC<StudentProfileProps> = ({ studentId }) => {
    const [student, setStudent] = useState<Student | null>(null);
    const [studentClass, setStudentClass] = useState<Class | null>(null);
    const [results, setResults] = useState<Result[]>([]);
    const [comment, setComment] = useState<Comment | null>(null);
    const [attendance, setAttendance] = useState<AttendanceRecord | null>(null);
    const [subjects, setSubjects] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!studentId) return;
            setLoading(true);
            const [
                fetchedStudent,
                fetchedResults,
                fetchedComment,
                allSubjects,
                fetchedAttendance,
                allClasses
            ] = await Promise.all([
                apiGetStudentById(studentId),
                apiGetResultsByStudent(studentId),
                apiGetCommentByStudent(studentId),
                apiGetSubjects(),
                apiGetAttendanceByStudent(studentId),
                apiGetClasses()
            ]);
            
            setStudent(fetchedStudent || null);
            if (fetchedStudent) {
                setStudentClass(allClasses.find(c => c.id === fetchedStudent.classId) || null);
            }
            setResults(fetchedResults);
            setComment(fetchedComment || null);
            setAttendance(fetchedAttendance || null);

            const subjectMap = allSubjects.reduce((acc, subject) => {
                acc[subject.id] = subject.name;
                return acc;
            }, {} as Record<string, string>);
            setSubjects(subjectMap);

            setLoading(false);
        };
        fetchData();
    }, [studentId]);

    const getGrade = (total: number): string => {
        if (total >= 75) return 'A';
        if (total >= 65) return 'B';
        if (total >= 50) return 'C';
        if (total >= 40) return 'D';
        return 'F';
    }
    
    if (loading) return <div className="flex justify-center p-10"><Spinner /></div>;
    if (!student) return <Card>Student not found.</Card>;

    return (
        <div className="space-y-6">
            <Card>
                <div className="flex items-center space-x-4">
                    <div className="bg-indigo-100 dark:bg-indigo-800 p-3 rounded-full">
                        <UserIcon className="text-indigo-600 dark:text-indigo-300" size={24} />
                    </div>
                    <div>
                         <h2 className="text-2xl font-bold">{student.name}</h2>
                         <p className="text-gray-500 dark:text-gray-400">{studentClass?.name}</p>
                    </div>
                </div>
            </Card>

            <Card>
                 <h3 className="flex items-center text-xl font-semibold mb-4"><BookOpen size={20} className="mr-2"/> Academic Results</h3>
                 <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-2 px-4 text-left text-xs font-medium uppercase">Subject</th>
                                <th className="py-2 px-4 text-left text-xs font-medium uppercase">CA1</th>
                                <th className="py-2 px-4 text-left text-xs font-medium uppercase">CA2</th>
                                <th className="py-2 px-4 text-left text-xs font-medium uppercase">Exam</th>
                                <th className="py-2 px-4 text-left text-xs font-medium uppercase">Total</th>
                                <th className="py-2 px-4 text-left text-xs font-medium uppercase">Grade</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                             {results.map(res => {
                                const total = (res.ca1Score || 0) + (res.ca2Score || 0) + (res.examScore || 0);
                                return (
                                    <tr key={res.id}>
                                        <td className="py-2 px-4 whitespace-nowrap">{subjects[res.subjectId]}</td>
                                        <td className="py-2 px-4 whitespace-nowrap">{res.ca1Score}</td>
                                        <td className="py-2 px-4 whitespace-nowrap">{res.ca2Score}</td>
                                        <td className="py-2 px-4 whitespace-nowrap">{res.examScore}</td>
                                        <td className="py-2 px-4 whitespace-nowrap font-bold">{total}</td>
                                        <td className="py-2 px-4 whitespace-nowrap font-bold">{getGrade(total)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                 </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <h3 className="flex items-center text-xl font-semibold mb-4"><Calendar size={20} className="mr-2"/> Attendance</h3>
                    {attendance ? (
                        <div>
                            <p className="text-gray-600 dark:text-gray-400 mt-1">
                                {attendance.presentDays} / {attendance.totalDays} days attended
                            </p>
                            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-600 mt-2">
                                <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${(attendance.presentDays / attendance.totalDays) * 100}%` }}></div>
                            </div>
                            <p className="text-right text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">
                                {((attendance.presentDays / attendance.totalDays) * 100).toFixed(1)}%
                            </p>
                        </div>
                    ) : <p className="text-gray-500">No attendance data available.</p>}
                </Card>
                 <Card>
                    <h3 className="flex items-center text-xl font-semibold mb-4"><MessageSquare size={20} className="mr-2"/> Comments</h3>
                    <div className="space-y-4">
                         {comment?.classTeacherComment && (
                             <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <p className="font-semibold text-sm">Class Teacher</p>
                                <p className="text-gray-600 dark:text-gray-400 italic mt-1">"{comment.classTeacherComment}"</p>
                            </div>
                        )}
                        {comment?.headOfSchoolComment && (
                            <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <p className="font-semibold text-sm">Head of School</p>
                                <p className="text-gray-600 dark:text-gray-400 italic mt-1">"{comment.headOfSchoolComment}"</p>
                            </div>
                        )}
                        {!comment?.classTeacherComment && !comment?.headOfSchoolComment && (
                            <p className="text-gray-500">No comments available.</p>
                        )}
                    </div>
                 </Card>
            </div>
        </div>
    );
};

export default StudentProfile;