
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { apiGetClasses, apiGetSubjects, apiGetStudentsByClass, apiGetResultsByStudentAndSubject, apiUpdateResult } from '../../services/mockApiService';
import { Class, Subject, Student, Result } from '../../types';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';

type ResultInput = {
    ca1Score: string;
    ca2Score: string;
    examScore: string;
};

const ResultEntry: React.FC = () => {
    const { user } = useAuth();
    const [classes, setClasses] = useState<Class[]>([]);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [selectedClass, setSelectedClass] = useState<string>('');
    const [selectedSubject, setSelectedSubject] = useState<string>('');
    const [students, setStudents] = useState<Student[]>([]);
    const [results, setResults] = useState<Record<string, ResultInput>>({});
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            const [fetchedClasses, fetchedSubjects] = await Promise.all([apiGetClasses(), apiGetSubjects()]);
            setClasses(fetchedClasses);

            if (user?.subjectIds) {
                const teacherSubjects = fetchedSubjects.filter(s => user.subjectIds?.includes(s.id));
                setSubjects(teacherSubjects);
            } else {
                 setSubjects(fetchedSubjects);
            }
        };
        fetchData();
    }, [user]);

    const fetchStudentsAndResults = useCallback(async () => {
        if (!selectedClass || !selectedSubject) return;
        setLoading(true);
        const fetchedStudents = await apiGetStudentsByClass(selectedClass);
        setStudents(fetchedStudents);

        const newResults: Record<string, ResultInput> = {};
        for (const student of fetchedStudents) {
            const result = await apiGetResultsByStudentAndSubject(student.id, selectedSubject);
            newResults[student.id] = {
                ca1Score: result?.ca1Score?.toString() || '',
                ca2Score: result?.ca2Score?.toString() || '',
                examScore: result?.examScore?.toString() || ''
            };
        }
        setResults(newResults);
        setLoading(false);
    }, [selectedClass, selectedSubject]);

    useEffect(() => {
        fetchStudentsAndResults();
    }, [fetchStudentsAndResults]);

    const handleResultChange = (studentId: string, field: keyof ResultInput, value: string) => {
        const numValue = parseInt(value, 10);

        let isValid = false;
        if (value === '') {
            isValid = true;
        } else if (!isNaN(numValue) && numValue >= 0) {
            switch (field) {
                case 'ca1Score':
                case 'ca2Score':
                    if (numValue <= 20) isValid = true;
                    break;
                case 'examScore':
                    if (numValue <= 60) isValid = true;
                    break;
            }
        }
    
        if (isValid) {
            setResults(prev => ({
                ...prev,
                [studentId]: {
                    ...prev[studentId],
                    [field]: value,
                }
            }));
        }
    };

    const handleSave = async () => {
        setSaving(true);
        for (const studentId in results) {
            const { ca1Score, ca2Score, examScore } = results[studentId];
            await apiUpdateResult(studentId, selectedSubject, ca1Score ? parseInt(ca1Score) : null, ca2Score ? parseInt(ca2Score) : null, examScore ? parseInt(examScore) : null);
        }
        setSaving(false);
        alert('Results saved successfully!');
    };
    
    const getTotal = (ca1ScoreStr: string, ca2ScoreStr: string, examScoreStr: string) => {
        const ca1 = parseInt(ca1ScoreStr) || 0;
        const ca2 = parseInt(ca2ScoreStr) || 0;
        const exam = parseInt(examScoreStr) || 0;
        return ca1 + ca2 + exam;
    }

    return (
        <Card title="Result Entry">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                    <label htmlFor="class" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Class</label>
                    <select id="class" value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600">
                        <option value="">Select a class</option>
                        {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                    <select id="subject" value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600">
                        <option value="">Select a subject</option>
                        {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
            </div>
            {loading ? <Spinner /> : students.length > 0 && (
                <>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white dark:bg-gray-800">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Student Name</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">CA1 Score (20)</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">CA2 Score (20)</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Exam Score (60)</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {students.map(student => (
                                <tr key={student.id}>
                                    <td className="py-4 px-6">{student.name}</td>
                                    <td className="py-4 px-6">
                                        <input type="number" max="20" className="w-20 p-1 border rounded-md dark:bg-gray-700 dark:border-gray-600" value={results[student.id]?.ca1Score || ''} onChange={e => handleResultChange(student.id, 'ca1Score', e.target.value)} />
                                    </td>
                                    <td className="py-4 px-6">
                                        <input type="number" max="20" className="w-20 p-1 border rounded-md dark:bg-gray-700 dark:border-gray-600" value={results[student.id]?.ca2Score || ''} onChange={e => handleResultChange(student.id, 'ca2Score', e.target.value)} />
                                    </td>
                                    <td className="py-4 px-6">
                                        <input type="number" max="60" className="w-20 p-1 border rounded-md dark:bg-gray-700 dark:border-gray-600" value={results[student.id]?.examScore || ''} onChange={e => handleResultChange(student.id, 'examScore', e.target.value)} />
                                    </td>
                                    <td className="py-4 px-6 font-semibold">{getTotal(results[student.id]?.ca1Score, results[student.id]?.ca2Score, results[student.id]?.examScore)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-end mt-6">
                    <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400">
                        {saving ? 'Saving...' : 'Save Results'}
                    </button>
                </div>
                </>
            )}
        </Card>
    );
};

export default ResultEntry;