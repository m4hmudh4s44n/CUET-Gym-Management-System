import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const Members = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [memberToDelete, setMemberToDelete] = useState(null);
    const [editingMember, setEditingMember] = useState({
        name: '', email: '', status: 'Active', plan: 'Standard', phone: '', gender: ''
    });

    const location = useLocation();
    const navigate = useNavigate();

    // Fetch members
    const fetchMembers = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/members');
            setMembers(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching members:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    // Check for openAddModal state from navigation
    useEffect(() => {
        if (location.state?.openAddModal) {
            setEditingMember({ name: '', email: '', status: 'Active', plan: 'Standard', phone: '', gender: '' });
            setIsModalOpen(true);
            // Clear state so it doesn't reopen on refresh/back
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [location, navigate]);

    const handleDelete = (member) => {
        setMemberToDelete(member);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!memberToDelete) return;
        try {
            await axios.delete(`http://localhost:5000/api/members/${memberToDelete._id}`);
            fetchMembers(); // Re-fetch to ensure sync
            setIsDeleteModalOpen(false);
            setMemberToDelete(null);
            // Optional: Success toast
        } catch (error) {
            console.error('Frontend: Error deleting member:', error);
            alert(`Failed to delete member: ${error.message}`);
        }
    };

    const handleEdit = (member) => {
        setEditingMember({ ...member });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingMember({ name: '', email: '', status: 'Active', plan: 'Standard', phone: '', gender: '' });
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        try {
            if (editingMember._id) {
                // Update existing member
                const response = await axios.put(`http://localhost:5000/api/members/${editingMember._id}`, editingMember);
                setMembers(members.map(member =>
                    member._id === editingMember._id ? response.data : member
                ));
            } else {
                // Create new member
                const response = await axios.post('http://localhost:5000/api/members', editingMember);
                setMembers([response.data, ...members]);
            }
            setIsModalOpen(false);
            setEditingMember(null);
        } catch (error) {
            console.error('Error saving member:', error);
            alert('Error saving member. Please check inputs.');
        }
    };

    return (
        <div className="animate-fade-in-up relative">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-white tracking-tight">Members Management</h2>
                <Button
                    variant="primary"
                    onClick={handleAdd}
                    className="bg-blue-600 hover:bg-blue-700 border-none shadow-lg shadow-blue-900/20"
                >
                    + Add New Member
                </Button>
            </div>

            <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-800">
                        <thead className="bg-gray-800/50">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Email</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Join Date</th>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-400">Loading members...</td>
                                </tr>
                            ) : members.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-400">No members found.</td>
                                </tr>
                            ) : (
                                members.map((member) => (
                                    <tr key={member._id} className="hover:bg-gray-800/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white font-bold">
                                                    {member.name ? member.name.charAt(0).toUpperCase() : '?'}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-white">{member.name}</div>
                                                    <div className="text-xs text-gray-500">{member.phone || 'No phone'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-400">{member.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${member.status === 'Active' ? 'bg-green-900/30 text-green-400 border border-green-900' :
                                                member.status === 'Inactive' ? 'bg-red-900/30 text-red-400 border border-red-900' :
                                                    'bg-yellow-900/30 text-yellow-400 border border-yellow-900'
                                                }`}>
                                                {member.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {member.joinDate ? new Date(member.joinDate).toLocaleDateString() : '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleEdit(member)}
                                                className="text-blue-400 hover:text-blue-300 mr-4 transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(member)}
                                                className="text-red-400 hover:text-red-300 transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Add/Edit Modal */}
            {isModalOpen && editingMember && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up my-8">
                        <h3 className="text-xl font-bold text-white mb-4">{editingMember._id ? 'Edit Member' : 'Add New Member'}</h3>
                        <div className="space-y-4 max-h-[70vh] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-700">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Name *</label>
                                <input
                                    type="text"
                                    value={editingMember.name}
                                    onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Email *</label>
                                <input
                                    type="email"
                                    value={editingMember.email}
                                    onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Status</label>
                                    <select
                                        value={editingMember.status}
                                        onChange={(e) => setEditingMember({ ...editingMember, status: e.target.value })}
                                        className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                        <option value="Pending">Pending</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Gender</label>
                                    <select
                                        value={editingMember.gender}
                                        onChange={(e) => setEditingMember({ ...editingMember, gender: e.target.value })}
                                        className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Phone</label>
                                <input
                                    type="tel"
                                    value={editingMember.phone}
                                    onChange={(e) => setEditingMember({ ...editingMember, phone: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="+1 234 567 890"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-800">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors animate-fade-in"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg shadow-blue-900/20 transition-all hover:scale-105 active:scale-95"
                            >
                                {editingMember._id ? 'Save Changes' : 'Create Member'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && memberToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-fade-in-up">
                        <h3 className="text-xl font-bold text-white mb-4">Confirm Delete</h3>
                        <p className="text-gray-400 mb-6">Are you sure you want to delete <span className="text-white font-semibold">{memberToDelete.name}</span>? This action cannot be undone.</p>
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-lg shadow-red-900/20 transition-all"
                            >
                                Delete Member
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Members;
