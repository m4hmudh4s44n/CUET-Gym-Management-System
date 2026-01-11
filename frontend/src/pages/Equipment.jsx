import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import axios from 'axios';

const Equipment = () => {
    const [equipment, setEquipment] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    // New item state
    const [newItem, setNewItem] = useState({ name: '', status: 'Available', lastService: '' });
    const [viewingReports, setViewingReports] = useState(null);

    useEffect(() => {
        fetchEquipment();
    }, []);

    const fetchEquipment = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipment');
            setEquipment(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching equipment:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this equipment?')) {
            try {
                await axios.delete(`http://localhost:5000/api/equipment/${id}`);
                setEquipment(equipment.filter(item => item._id !== id));
            } catch (error) {
                console.error('Error deleting equipment:', error);
                alert('Failed to delete equipment');
            }
        }
    };

    const handleEdit = (item) => {
        setEditingItem({ ...item });
        setNewItem({ name: '', status: 'Available', lastService: '' }); // Reset new item
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingItem(null);
        setNewItem({ name: '', status: 'Available', lastService: '' });
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        try {
            if (editingItem) {
                // Update
                const response = await axios.put(`http://localhost:5000/api/equipment/${editingItem._id}`, editingItem);
                setEquipment(equipment.map(item => item._id === editingItem._id ? response.data : item));
            } else {
                // Create
                const response = await axios.post('http://localhost:5000/api/equipment', newItem);
                setEquipment([...equipment, response.data]);
            }
            setIsModalOpen(false);
            setEditingItem(null);
        } catch (error) {
            console.error('Error saving equipment:', error);
            alert('Failed to save equipment');
        }
    };

    const handleResolveReport = async (equipmentId, reportId) => {
        try {
            const response = await axios.post(`http://localhost:5000/api/equipment/${equipmentId}/resolve-report`, {
                reportId
            });

            // Update equipment list with new data
            setEquipment(equipment.map(item => item._id === equipmentId ? response.data : item));

            // Update viewing reports if open
            if (viewingReports && viewingReports._id === equipmentId) {
                setViewingReports(response.data);
            }

            alert('Report resolved successfully!');
        } catch (error) {
            console.error('Error resolving report:', error);
            alert('Failed to resolve report');
        }
    };

    const [requests, setRequests] = useState([]);
    const [viewingRequests, setViewingRequests] = useState(false);

    const fetchRequests = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipment-requests');
            setRequests(response.data);
            setViewingRequests(true);
        } catch (error) {
            console.error('Error fetching requests:', error);
            alert('Failed to fetch requests');
        }
    };

    const handleRequestStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/equipment-requests/${id}/status`, { status });
            setRequests(requests.map(req => req._id === id ? { ...req, status } : req));
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    return (
        <div className="animate-fade-in-up relative">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-white tracking-tight">Equipment Inventory</h2>
                <div className="flex gap-4">
                    <Button
                        variant="secondary"
                        onClick={fetchRequests}
                        className="bg-purple-600 hover:bg-purple-700 border-none shadow-lg shadow-purple-900/20 text-white"
                    >
                        View Requests
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleAdd}
                        className="bg-blue-600 hover:bg-blue-700 border-none shadow-lg shadow-blue-900/20"
                    >
                        + Add Equipment
                    </Button>
                </div>
            </div>

            <Card className="bg-gray-900 border-gray-800 shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-800">
                        <thead className="bg-black/40">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Service</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reports</th>
                                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-400">Loading equipment...</td>
                                </tr>
                            ) : equipment.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-400">No equipment found.</td>
                                </tr>
                            ) : (
                                equipment.map((item) => (
                                    <tr key={item._id} className="hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-200">{item.name}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === 'Available' ? 'bg-green-900/20 text-green-400 border border-green-900/50' :
                                                item.status === 'Needs Repair' ? 'bg-red-900/20 text-red-400 border border-red-900/50' :
                                                    'bg-yellow-900/20 text-yellow-400 border border-yellow-900/50'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {item.lastService ? new Date(item.lastService).toLocaleDateString() : '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {item.reports && item.reports.length > 0 ? (
                                                (() => {
                                                    const openCount = item.reports.filter(r => r.status === 'Open').length;
                                                    if (openCount > 0) {
                                                        return (
                                                            <button
                                                                onClick={() => setViewingReports(item)}
                                                                className="group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-900/20 hover:bg-red-900/30 border border-red-900/50 hover:border-red-500/50 transition-all duration-300"
                                                            >
                                                                <div className="relative">
                                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-20"></span>
                                                                    <span className="relative inline-flex text-lg">⚠️</span>
                                                                </div>
                                                                <div className="flex flex-col items-start">
                                                                    <span className="text-xs font-bold text-red-400">{openCount} Issue{openCount !== 1 ? 's' : ''}</span>
                                                                    <span className="text-[10px] text-red-500/70 group-hover:text-red-400/70 font-medium">View & Resolve</span>
                                                                </div>
                                                            </button>
                                                        );
                                                    } else {
                                                        return (
                                                            <button
                                                                onClick={() => setViewingReports(item)}
                                                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-900/10 hover:bg-green-900/20 border border-green-900/30 hover:border-green-500/30 transition-all duration-300 group"
                                                            >
                                                                <span>✅</span>
                                                                <div className="flex flex-col items-start">
                                                                    <span className="text-xs font-bold text-green-400">All Solved</span>
                                                                    <span className="text-[10px] text-green-600/70 group-hover:text-green-500/70">{item.reports.length} Past Report{item.reports.length !== 1 ? 's' : ''}</span>
                                                                </div>
                                                            </button>
                                                        );
                                                    }
                                                })()
                                            ) : (
                                                <div className="flex items-center gap-2 opacity-50">
                                                    <span className="text-gray-600 text-lg">🛡️</span>
                                                    <span className="text-xs font-medium text-gray-500">Healthy</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="text-blue-400 hover:text-blue-300 mr-4 transition-colors"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item._id)}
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

            {/* Edit/Add Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up">
                        <h3 className="text-xl font-bold text-white mb-4">{editingItem ? 'Edit Equipment' : 'Add Equipment'}</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                                <input
                                    type="text"
                                    value={editingItem ? editingItem.name : newItem.name}
                                    onChange={(e) => editingItem ? setEditingItem({ ...editingItem, name: e.target.value }) : setNewItem({ ...newItem, name: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Status</label>
                                <select
                                    value={editingItem ? editingItem.status : newItem.status}
                                    onChange={(e) => editingItem ? setEditingItem({ ...editingItem, status: e.target.value }) : setNewItem({ ...newItem, status: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                >
                                    <option value="Available">Available</option>
                                    <option value="Under Maintenance">Under Maintenance</option>
                                    <option value="Needs Repair">Needs Repair</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Last Service</label>
                                <input
                                    type="date"
                                    value={editingItem ? (editingItem.lastService ? new Date(editingItem.lastService).toISOString().split('T')[0] : '') : newItem.lastService}
                                    onChange={(e) => editingItem ? setEditingItem({ ...editingItem, lastService: e.target.value }) : setNewItem({ ...newItem, lastService: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg shadow-blue-900/20 transition-all"
                            >
                                {editingItem ? 'Save Changes' : 'Add Equipment'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Reports View Modal */}
            {viewingReports && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-2xl shadow-2xl animate-fade-in-up my-8 max-h-[80vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-white">User Reports: {viewingReports.name}</h3>
                            <button
                                onClick={() => setViewingReports(null)}
                                className="p-2 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-3">
                            {viewingReports.reports && viewingReports.reports.length > 0 ? (
                                viewingReports.reports.map((report, index) => (
                                    <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="flex-1">
                                                <p className="text-white font-medium">{report.issue}</p>
                                                <p className="text-gray-400 text-sm mt-1">
                                                    Reported on: {new Date(report.date).toLocaleDateString()} at {new Date(report.date).toLocaleTimeString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${report.status === 'Open'
                                                    ? 'bg-orange-900/30 text-orange-400 border border-orange-900'
                                                    : 'bg-green-900/30 text-green-400 border border-green-900'
                                                    }`}>
                                                    {report.status}
                                                </span>
                                                {report.status === 'Open' && (
                                                    <button
                                                        onClick={() => handleResolveReport(viewingReports._id, report._id)}
                                                        className="px-3 py-1 text-xs font-semibold bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors whitespace-nowrap"
                                                    >
                                                        ✓ Resolve
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-400 text-center py-8">No reports for this equipment.</p>
                            )}
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-800">
                            <button
                                onClick={() => setViewingReports(null)}
                                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Equipment Requests Modal */}
            {viewingRequests && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-4xl shadow-2xl animate-fade-in-up my-8 max-h-[85vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-white">Equipment Requests</h3>
                            <button
                                onClick={() => setViewingRequests(false)}
                                className="p-2 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            {requests.length === 0 ? (
                                <div className="col-span-2 text-center py-12 text-gray-400">
                                    No pending equipment requests.
                                </div>
                            ) : (
                                requests.map((req) => (
                                    <div key={req._id} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5 flex flex-col">
                                        <div className="flex justify-between items-start mb-3">
                                            <h4 className="text-lg font-bold text-white">{req.name}</h4>
                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${req.status === 'Pending' ? 'bg-yellow-900/30 text-yellow-500' :
                                                    req.status === 'Approved' ? 'bg-green-900/30 text-green-500' :
                                                        'bg-red-900/30 text-red-500'
                                                }`}>
                                                {req.status}
                                            </span>
                                        </div>

                                        {req.imageUrl && (
                                            <img src={req.imageUrl} alt={req.name} className="w-full h-40 object-cover rounded-lg mb-4 bg-gray-900" />
                                        )}

                                        <p className="text-gray-300 text-sm mb-4 flex-grow">{req.description}</p>

                                        <div className="text-xs text-gray-500 mb-4">
                                            Requested on: {new Date(req.date).toLocaleDateString()}
                                        </div>

                                        {req.status === 'Pending' && (
                                            <div className="flex gap-2 mt-auto">
                                                <button
                                                    onClick={() => handleRequestStatus(req._id, 'Approved')}
                                                    className="flex-1 py-2 bg-green-600 hover:bg-green-500 text-white text-sm font-bold rounded-lg transition-colors"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleRequestStatus(req._id, 'Rejected')}
                                                    className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-bold rounded-lg transition-colors"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Equipment;
