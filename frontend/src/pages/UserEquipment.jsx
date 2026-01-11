import React, { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const UserEquipment = () => {
    const { user } = useAuth();
    const [equipmentList, setEquipmentList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [reportingItem, setReportingItem] = useState(null);
    const [issueType, setIssueType] = useState('');

    useEffect(() => {
        fetchEquipment();
    }, []);

    const fetchEquipment = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipment');
            setEquipmentList(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching equipment:', err);
            setError('Failed to load equipment.');
            setLoading(false);
        }
    };

    // Helper function to get appropriate equipment image based on name
    const getEquipmentImage = (equipmentName) => {
        const name = equipmentName.toLowerCase();

        // Map equipment names to image paths
        if (name.includes('treadmill')) {
            return '/images/equipment/treadmill.png';
        } else if (name.includes('dumbbell') || name.includes('weight') || name.includes('barbell')) {
            return '/images/equipment/dumbbells.png';
        } else if (name.includes('bench') || name.includes('press')) {
            return '/images/equipment/bench_press.png';
        } else if (name.includes('rowing') || name.includes('rower')) {
            return '/images/equipment/rowing_machine.png';
        } else if (name.includes('elliptical') || name.includes('cross trainer')) {
            return '/images/equipment/elliptical.png';
        } else if (name.includes('cable') || name.includes('pulley')) {
            return '/images/equipment/cable_machine.png';
        }

        // Default fallback
        return null;
    };



    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [requestData, setRequestData] = useState({ name: '', description: '', imageUrl: '' });

    const handleRequestEquipment = () => {
        setIsRequestModalOpen(true);
    };

    const handleRequestSubmit = async () => {
        if (!requestData.name || !requestData.description) {
            alert('Please fill in name and description');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/equipment-requests', {
                ...requestData,
                requestedBy: user?._id // Send user ID if available
            });
            alert('Request submitted successfully!');
            setIsRequestModalOpen(false);
            setRequestData({ name: '', description: '', imageUrl: '' });
        } catch (err) {
            console.error('Error submitting request:', err);
            alert('Failed to submit request.');
        }
    };

    const openReportModal = (item) => {
        setReportingItem(item);
        setIsReportModalOpen(true);
        setIssueType('');
    };

    const handleSubmitReport = async () => {
        if (issueType && reportingItem) {
            try {
                await axios.post(`http://localhost:5000/api/equipment/${reportingItem._id}/report`, {
                    issue: issueType
                });

                // Refresh the list to show updated status if needed
                fetchEquipment();

                setIsReportModalOpen(false);
                setReportingItem(null);
                setIssueType('');
                alert('Report submitted successfully!');
            } catch (err) {
                console.error('Error submitting report:', err);
                alert('Failed to submit report.');
            }
        }
    };

    if (loading) return <div className="text-white text-center py-20">Loading equipment...</div>;
    if (error) return <div className="text-red-500 text-center py-20">{error}</div>;

    return (
        <MainLayout>
            <div className="bg-black min-h-screen py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 animate-fade-in-up">
                        <h1 className="text-5xl font-bold text-white tracking-tight mb-4">
                            Gym Equipment
                        </h1>
                        <p className="max-w-xl mx-auto text-xl text-gray-400 font-light">
                            Check availability, report issues, or request new gear.
                        </p>
                        {user && (
                            <div className="mt-8">
                                <Button variant="primary" onClick={handleRequestEquipment} className="px-8 py-3 text-lg bg-blue-600 hover:bg-blue-700 border-none shadow-lg shadow-blue-900/20">
                                    Request New Equipment
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
                        {equipmentList.map((item, index) => (
                            <div key={item._id} className={`bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:transform hover:-translate-y-1 animate-fade-in-up delay-${(index % 3 + 1) * 100}`}>
                                <div className="text-center">
                                    <div className="h-64 w-full mb-4 overflow-hidden bg-gray-800 flex items-center justify-center">
                                        {getEquipmentImage(item.name) ? (
                                            <img
                                                src={getEquipmentImage(item.name)}
                                                alt={item.name}
                                                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                                            />
                                        ) : (
                                            <span className="text-gray-500 text-4xl">🏋️</span>
                                        )}
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold text-white mb-3">{item.name}</h3>

                                        {user && (
                                            <>
                                                <div className="mb-6">
                                                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${item.status === 'Available'
                                                        ? 'bg-green-900/30 text-green-400 border border-green-900'
                                                        : 'bg-red-900/30 text-red-400 border border-red-900'
                                                        }`}>
                                                        {item.status}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() => openReportModal(item)}
                                                    className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 shadow-lg shadow-red-900/30 hover:shadow-red-900/50 transform hover:scale-[1.02] transition-all duration-300"
                                                >
                                                    ⚠️ Report Issue
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Vibrant Report Modal */}
            {isReportModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
                    <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 w-full max-w-md shadow-2xl relative overflow-hidden">
                        {/* Background Glow */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-pink-500 to-purple-500"></div>
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-500/20 rounded-full blur-3xl"></div>

                        <h3 className="text-2xl font-bold text-white mb-2">Report Issue</h3>
                        <p className="text-gray-400 mb-6">What's wrong with the <span className="text-white font-semibold">{reportingItem?.name}</span>?</p>

                        <div className="space-y-3 mb-8">
                            {['Broken / Damaged', 'Missing Parts', 'Not Working', 'Dirty / Unsanitary', 'Other'].map((option) => (
                                <button
                                    key={option}
                                    onClick={() => setIssueType(option)}
                                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${issueType === option
                                        ? 'bg-red-600/20 border-red-500 text-white shadow-inner'
                                        : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-750 hover:border-gray-600'
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={() => setIsReportModalOpen(false)}
                                className="flex-1 py-3 rounded-xl font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmitReport}
                                disabled={!issueType}
                                className={`flex-1 py-3 rounded-xl font-bold text-white shadow-lg transition-all duration-300 ${issueType
                                    ? 'bg-gradient-to-r from-red-600 to-pink-600 hover:shadow-red-900/40 hover:scale-[1.02]'
                                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                Submit Report
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Request Equipment Modal */}
            {isRequestModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
                    <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 w-full max-w-md shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                        <h3 className="text-2xl font-bold text-white mb-6">Request New Equipment</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Equipment Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                                    placeholder="e.g. Leg Press Machine"
                                    value={requestData.name}
                                    onChange={(e) => setRequestData({ ...requestData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Why is it needed?</label>
                                <textarea
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 h-24"
                                    placeholder="Brief description..."
                                    value={requestData.description}
                                    onChange={(e) => setRequestData({ ...requestData, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Image URL (Optional)</label>
                                <input
                                    type="text"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                                    placeholder="https://example.com/image.jpg"
                                    value={requestData.imageUrl}
                                    onChange={(e) => setRequestData({ ...requestData, imageUrl: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex space-x-4 mt-8">
                            <button
                                onClick={() => setIsRequestModalOpen(false)}
                                className="flex-1 py-3 rounded-xl font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleRequestSubmit}
                                className="flex-1 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/30 transition-all"
                            >
                                Submit Request
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
};

export default UserEquipment;
