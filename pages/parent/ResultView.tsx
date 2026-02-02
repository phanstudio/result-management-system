
import React, { useState, useEffect } from 'react';
import { apiGetStudentById, apiGetResultsByStudent, apiGetCommentByStudent, apiGetSubjects, apiGetAttendanceByStudent } from '../../services/mockApiService';
import { Student, Result, Comment, Subject, AttendanceRecord } from '../../types';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';

interface ResultViewProps {
  studentId: string;
}

const ResultView: React.FC<ResultViewProps> = ({ studentId }) => {
    const [student, setStudent] = useState<Student | null>(null);
    const [results, setResults] = useState<Result[]>([]);
    const [comment, setComment] = useState<Comment | null>(null);
    const [attendance, setAttendance] = useState<AttendanceRecord | null>(null);
    const [subjects, setSubjects] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!studentId) return;
            setLoading(true);
            const [fetchedStudent, fetchedResults, fetchedComment, allSubjects, fetchedAttendance] = await Promise.all([
                apiGetStudentById(studentId),
                apiGetResultsByStudent(studentId),
                apiGetCommentByStudent(studentId),
                apiGetSubjects(),
                apiGetAttendanceByStudent(studentId)
            ]);
            
            setStudent(fetchedStudent || null);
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

    if (loading) return <Card><Spinner /></Card>;
    if (!student) return <Card>Student not found.</Card>;

    return (
        <Card title={`Report for ${student.name}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Scores</h3>
                    <div className="overflow-x-auto border dark:border-gray-700 rounded-md">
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
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-2">Comments & Attendance</h3>
                    <div className="space-y-4">
                        {attendance && (
                             <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                <p className="font-semibold text-sm">Attendance</p>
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
                        )}
                        {comment?.classTeacherComment && (
                             <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                <p className="font-semibold text-sm">Class Teacher's Comment</p>
                                <p className="text-gray-600 dark:text-gray-400 italic mt-1">"{comment.classTeacherComment}"</p>
                            </div>
                        )}
                        {comment?.headOfSchoolComment && (
                            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                <p className="font-semibold text-sm">Head of School's Comment</p>
                                <p className="text-gray-600 dark:text-gray-400 italic mt-1">"{comment.headOfSchoolComment}"</p>
                            </div>
                        )}
                        {!comment?.classTeacherComment && !comment?.headOfSchoolComment && (
                            <p className="text-gray-500">No comments available.</p>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default ResultView;