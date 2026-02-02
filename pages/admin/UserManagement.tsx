
import React, { useState, useEffect } from 'react';
import { apiGetUsers, apiCreateUser, apiGetClasses, apiGetSubjects, apiGetAllStudents, apiUpdateUser } from '../../services/mockApiService';
import { User, UserRole, Class, Subject, Student } from '../../types';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import Modal from '../../components/ui/Modal';
import { PlusCircle, Upload, UserPlus, Edit } from 'lucide-react';

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBulkModalOpen, setBulkModalOpen] = useState(false);
  const [isAddUserModalOpen, setAddUserModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [newUser, setNewUser] = useState({
    name: '',
    username: '',
    role: UserRole.SUBJECT_TEACHER,
    classId: '',
    subjectIds: [] as string[],
    childIds: [] as string[],
  });
  const [classes, setClasses] = useState<Class[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    const fetchedUsers = await apiGetUsers();
    setUsers(fetchedUsers);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
    const fetchFormData = async () => {
        const [fetchedClasses, fetchedSubjects, fetchedStudents] = await Promise.all([
            apiGetClasses(),
            apiGetSubjects(),
            apiGetAllStudents(),
        ]);
        setClasses(fetchedClasses);
        setSubjects(fetchedSubjects);
        setAllStudents(fetchedStudents);
    };
    fetchFormData();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleBulkCreate = () => {
    if (file) {
      alert(`Simulating creation of users from ${file.name}`);
      setBulkModalOpen(false);
      setFile(null);
    }
  };
  
  const handleNewUserChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (e.target.multiple) {
        const selectedValues = Array.from((e.target as HTMLSelectElement).selectedOptions, option => option.value);
        setNewUser(prev => ({ ...prev, [name]: selectedValues }));
    } else {
         setNewUser(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const resetNewUserForm = () => {
    setNewUser({
        name: '',
        username: '',
        role: UserRole.SUBJECT_TEACHER,
        classId: '',
        subjectIds: [],
        childIds: [],
    });
  };

  const handleCreateSingleUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.username) {
        alert('Name and Username are required.');
        return;
    }
    setIsSubmitting(true);
    try {
        const { name, username, role, classId, subjectIds, childIds } = newUser;
        const userData: Omit<User, 'id'> = { name, username, role };

        if (role === UserRole.CLASS_TEACHER) {
            userData.classId = classId || undefined;
            userData.subjectIds = subjectIds;
        } else if (role === UserRole.SUBJECT_TEACHER) {
            userData.subjectIds = subjectIds;
        } else if (role === UserRole.PARENT) {
            userData.childIds = childIds;
        }
        
        await apiCreateUser(userData);
        alert('User created successfully!');
        await fetchUsers();
        setAddUserModalOpen(false);
        resetNewUserForm();
    } catch (error) {
        console.error(error);
        alert('Failed to create user.');
    } finally {
        setIsSubmitting(false);
    }
  };

  const openEditModal = (user: User) => {
    setEditingUser({ ...user });
    setEditModalOpen(true);
  };

  const handleEditUserChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!editingUser) return;
    const { name, value } = e.target;
    
    if (e.target.multiple) {
        const selectedValues = Array.from((e.target as HTMLSelectElement).selectedOptions, option => option.value);
        setEditingUser(prev => prev ? { ...prev, [name]: selectedValues } : null);
    } else {
         setEditingUser(prev => prev ? { ...prev, [name]: value } : null);
    }
  };

  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    setIsSubmitting(true);
    try {
        const userData: Partial<User> = {
            name: editingUser.name,
            role: editingUser.role,
            classId: editingUser.role === UserRole.CLASS_TEACHER ? editingUser.classId : undefined,
            subjectIds: (editingUser.role === UserRole.CLASS_TEACHER || editingUser.role === UserRole.SUBJECT_TEACHER) ? editingUser.subjectIds : undefined,
            childIds: editingUser.role === UserRole.PARENT ? editingUser.childIds : undefined
        };

        await apiUpdateUser(editingUser.id, userData);
        alert('User updated successfully!');
        await fetchUsers();
        setEditModalOpen(false);
        setEditingUser(null);
    } catch (error) {
        console.error(error);
        alert('Failed to update user.');
    } finally {
        setIsSubmitting(false);
    }
  };


  return (
    <Card title="User Management">
      <div className="flex justify-end mb-4 space-x-2">
        <button 
            onClick={() => setAddUserModalOpen(true)}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
            <UserPlus size={20} className="mr-2"/>
            Add User
        </button>
        <button 
            onClick={() => setBulkModalOpen(true)}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <PlusCircle size={20} className="mr-2"/>
            Bulk Create Users
        </button>
      </div>
      {loading ? (
        <Spinner />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-800">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Username</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="py-4 px-6 whitespace-nowrap">{user.name}</td>
                  <td className="py-4 px-6 whitespace-nowrap">{user.username}</td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-left text-sm font-medium">
                    <button onClick={() => openEditModal(user)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                      <Edit size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal isOpen={isBulkModalOpen} onClose={() => setBulkModalOpen(false)} title="Bulk Create Users">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Upload a CSV file with columns: name, username, role, classId (optional), subjectIds (optional, comma-separated), childIds (optional, comma-separated).</p>
        <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
            <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400"/>
                <div className="flex text-sm text-gray-600 dark:text-gray-400">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".csv"/>
                    </label>
                    <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                    CSV up to 10MB
                </p>
                {file && <p className="text-sm text-green-500 mt-2">{file.name}</p>}
            </div>
        </div>
        <div className="mt-4 flex justify-end">
            <button
                onClick={handleBulkCreate}
                disabled={!file}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400"
            >
                Create
            </button>
        </div>
      </Modal>
      <Modal isOpen={isAddUserModalOpen} onClose={() => setAddUserModalOpen(false)} title="Create New User">
        <form onSubmit={handleCreateSingleUser} className="space-y-4">
            <div>
                <label className="block text-sm font-medium">Full Name</label>
                <input type="text" name="name" value={newUser.name} onChange={handleNewUserChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600"/>
            </div>
            <div>
                <label className="block text-sm font-medium">Username</label>
                <input type="text" name="username" value={newUser.username} onChange={handleNewUserChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600"/>
            </div>
            <div>
                <label className="block text-sm font-medium">Role</label>
                <select name="role" value={newUser.role} onChange={handleNewUserChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600">
                    {Object.values(UserRole).map(role => <option key={role} value={role}>{role}</option>)}
                </select>
            </div>
            {newUser.role === UserRole.CLASS_TEACHER && (
                <div>
                    <label className="block text-sm font-medium">Class</label>
                    <select name="classId" value={newUser.classId} onChange={handleNewUserChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600">
                        <option value="">Select a class</option>
                        {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
            )}
            {(newUser.role === UserRole.CLASS_TEACHER || newUser.role === UserRole.SUBJECT_TEACHER) && (
                 <div>
                    <label className="block text-sm font-medium">Subjects</label>
                    <select name="subjectIds" value={newUser.subjectIds} onChange={handleNewUserChange} multiple className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 h-32">
                        {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
            )}
             {newUser.role === UserRole.PARENT && (
                 <div>
                    <label className="block text-sm font-medium">Children</label>
                    <select name="childIds" value={newUser.childIds} onChange={handleNewUserChange} multiple className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 h-32">
                        {allStudents.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
            )}
            <div className="flex justify-end pt-4">
                 <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400">
                    {isSubmitting ? 'Creating...' : 'Create User'}
                 </button>
            </div>
        </form>
      </Modal>

      {editingUser && (
        <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title={`Edit User: ${editingUser.name}`}>
            <form onSubmit={handleUpdateUser} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Full Name</label>
                    <input type="text" name="name" value={editingUser.name} onChange={handleEditUserChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600"/>
                </div>
                <div>
                    <label className="block text-sm font-medium">Username</label>
                    <input type="text" name="username" value={editingUser.username} disabled className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-600 dark:border-gray-500 cursor-not-allowed"/>
                </div>
                <div>
                    <label className="block text-sm font-medium">Role</label>
                    <select name="role" value={editingUser.role} onChange={handleEditUserChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600">
                        {Object.values(UserRole).map(role => <option key={role} value={role}>{role}</option>)}
                    </select>
                </div>
                {editingUser.role === UserRole.CLASS_TEACHER && (
                    <div>
                        <label className="block text-sm font-medium">Class</label>
                        <select name="classId" value={editingUser.classId} onChange={handleEditUserChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600">
                            <option value="">Select a class</option>
                            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                )}
                {(editingUser.role === UserRole.CLASS_TEACHER || editingUser.role === UserRole.SUBJECT_TEACHER) && (
                    <div>
                        <label className="block text-sm font-medium">Subjects</label>
                        <select name="subjectIds" value={editingUser.subjectIds} onChange={handleEditUserChange} multiple className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 h-32">
                            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                )}
                {editingUser.role === UserRole.PARENT && (
                    <div>
                        <label className="block text-sm font-medium">Children</label>
                        <select name="childIds" value={editingUser.childIds} onChange={handleEditUserChange} multiple className="mt-1 block w-full border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 h-32">
                            {allStudents.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                )}
                <div className="flex justify-end pt-4">
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400">
                        {isSubmitting ? 'Updating...' : 'Update User'}
                    </button>
                </div>
            </form>
        </Modal>
      )}
    </Card>
  );
};

export default UserManagement;