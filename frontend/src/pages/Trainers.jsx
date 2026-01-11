import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import axios from 'axios';

const Trainers = () => {
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [trainerToDelete, setTrainerToDelete] = useState(null);
    const [editingTrainer, setEditingTrainer] = useState({
        name: '', specialty: '', status: 'Available', experience: '', contact: ''
    });

    useEffect(() => {
        fetchTrainers();
    }, []);

    const fetchTrainers = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/trainers');
            setTrainers(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching trainers:', error);
            setLoading(false);
        }
    };

    const handleDelete = (trainer) => {
        setTrainerToDelete(trainer);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!trainerToDelete) return;
        try {
            await axios.delete(`http://localhost:5000/api/trainers/${trainerToDelete._id}`);
            fetchTrainers();
            setIsDeleteModalOpen(false);
            setTrainerToDelete(null);
        } catch (error) {
            console.error('Error deleting trainer:', error);
            alert('Failed to delete trainer');
        }
    };

    const handleEdit = (trainer) => {
        setEditingTrainer({ ...trainer });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingTrainer({ name: '', specialty: '', status: 'Available', experience: '', contact: '' });
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        try {
            if (editingTrainer._id) {
                // Update
                const response = await axios.put(`http://localhost:5000/api/trainers/${editingTrainer._id}`, editingTrainer);
                setTrainers(trainers.map(t => t._id === editingTrainer._id ? response.data : t));
            } else {
                // Create
                const response = await axios.post('http://localhost:5000/api/trainers', editingTrainer);
                setTrainers([response.data, ...trainers]);
            }
            setIsModalOpen(false);
            setEditingTrainer(null);
        } catch (error) {
            console.error('Error saving trainer:', error);
            alert('Failed to save trainer');
        }
    };

    return (
        <div className="animate-fade-in-up relative">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-white tracking-tight">Trainers Management</h2>
                <Button
                    variant="primary"
                    onClick={handleAdd}
                    className="bg-blue-600 hover:bg-blue-700 border-none shadow-lg shadow-blue-900/20"
                >
                    + Add New Trainer
                </Button>
            </div>

            <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-800">
                        <thead className="bg-gray-800/50">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Specialty</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Experience</th>
                                <th scope="col" className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-400">Loading trainers...</td>
                                </tr>
                            ) : trainers.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-400">No trainers found.</td>
                                </tr>
                            ) : (
                                trainers.map((trainer) => (
                                    <tr key={trainer._id} className="hover:bg-gray-800/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white font-bold">
                                                    {trainer.name ? trainer.name.charAt(0).toUpperCase() : '?'}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-white">{trainer.name}</div>
                                                    <div className="text-xs text-gray-500">{trainer.contact || 'No contact'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-400">{trainer.specialty}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${trainer.status === 'Available' ? 'bg-green-900/30 text-green-400 border border-green-900' :
                                                trainer.status === 'Booked' ? 'bg-red-900/30 text-red-400 border border-red-900' :
                                                    'bg-yellow-900/30 text-yellow-400 border border-yellow-900'
                                                }`}>
                                                {trainer.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {trainer.experience || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleEdit(trainer)}
                                                className="text-blue-400 hover:text-blue-300 mr-4 transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(trainer)}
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
            {isModalOpen && editingTrainer && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up my-8">
                        <h3 className="text-xl font-bold text-white mb-4">{editingTrainer._id ? 'Edit Trainer' : 'Add New Trainer'}</h3>
                        <div className="space-y-4 max-h-[70vh] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-700">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Name *</label>
                                <input
                                    type="text"
                                    value={editingTrainer.name}
                                    onChange={(e) => setEditingTrainer({ ...editingTrainer, name: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Specialty *</label>
                                <input
                                    type="text"
                                    value={editingTrainer.specialty}
                                    onChange={(e) => setEditingTrainer({ ...editingTrainer, specialty: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="Yoga, HIIT, Boxing"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Status</label>
                                    <select
                                        value={editingTrainer.status}
                                        onChange={(e) => setEditingTrainer({ ...editingTrainer, status: e.target.value })}
                                        className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    >
                                        <option value="Available">Available</option>
                                        <option value="Booked">Booked</option>
                                        <option value="Away">Away</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Experience</label>
                                    <input
                                        type="text"
                                        value={editingTrainer.experience}
                                        onChange={(e) => setEditingTrainer({ ...editingTrainer, experience: e.target.value })}
                                        className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                        placeholder="5 yrs"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Contact</label>
                                <input
                                    type="text"
                                    value={editingTrainer.contact}
                                    onChange={(e) => setEditingTrainer({ ...editingTrainer, contact: e.target.value })}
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
                                {editingTrainer._id ? 'Save Changes' : 'Create Trainer'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && trainerToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-fade-in-up">
                        <h3 className="text-xl font-bold text-white mb-4">Confirm Delete</h3>
                        <p className="text-gray-400 mb-6">Are you sure you want to delete <span className="text-white font-semibold">{trainerToDelete.name}</span>? This action cannot be undone.</p>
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
                                Delete Trainer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Trainers;
