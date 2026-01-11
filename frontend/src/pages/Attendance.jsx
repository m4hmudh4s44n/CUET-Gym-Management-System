import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import axios from 'axios';

const Attendance = () => {
    const [attendanceData, setAttendanceData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newRecord, setNewRecord] = useState({
        name: '',
        userId: '',
        hall: 'Muktijoddha Hall',
        gender: 'Male',
        time: '' // Initialize time
    });

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/attendance');
            setAttendanceData(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching attendance:', error);
            setLoading(false);
        }
    };

    const handleLogAttendance = async () => {
        // Validate User ID Format: YYDDRRR (7 digits)
        const userIdRegex = /^\d{2}(0[1-4])\d{3}$/;
        if (!userIdRegex.test(newRecord.userId)) {
            alert('Invalid User ID format. Must be YYDDRRR (e.g., 2104128). Codes: 01(CE), 02(EEE), 03(ME), 04(CSE)');
            return;
        }

        try {
            const record = {
                ...newRecord,
                date: new Date().toISOString().split('T')[0],
                time: newRecord.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status: 'Present'
            };

            const response = await axios.post('http://localhost:5000/api/attendance', record);
            setAttendanceData([response.data, ...attendanceData]);
            setIsModalOpen(false);
            setNewRecord({ name: '', userId: '', hall: 'Muktijoddha Hall', gender: 'Male', time: '' });
        } catch (error) {
            console.error('Error logging attendance:', error);
            alert(error.response?.data?.message || 'Failed to log attendance');
        }
    };

    const handleCheckOut = async (id) => {
        try {
            const exitTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const response = await axios.put(`http://localhost:5000/api/attendance/${id}`, {
                exitTime: exitTime,
                status: 'Checked Out'
            });

            // Update local state
            setAttendanceData(attendanceData.map(record =>
                record._id === id ? response.data : record
            ));
        } catch (error) {
            console.error('Error logging exit time:', error);
            alert('Failed to check out');
        }
    };

    return (
        <div className="animate-fade-in-up relative">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-white tracking-tight">Attendance Log</h2>
                <div className="flex space-x-4">
                    <Button
                        variant="primary"
                        onClick={() => {
                            // Set default time to current time formatted for input type="time" if desired, 
                            // or leave empty to default to current time on submit.
                            // Let's pre-fill with current time for better UX
                            const now = new Date();
                            const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
                            setNewRecord(prev => ({ ...prev, time: timeString }));
                            setIsModalOpen(true);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 border-none shadow-lg shadow-blue-900/20"
                    >
                        + Log Attendance
                    </Button>
                </div>
            </div>

            <Card className="bg-gray-900 border-gray-800 shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-800">
                        <thead className="bg-black/40">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gender</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hall</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Exit Time</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-4 text-center text-gray-400">Loading attendance...</td>
                                </tr>
                            ) : attendanceData.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-4 text-center text-gray-400">No attendance records found.</td>
                                </tr>
                            ) : (
                                attendanceData.map((record) => (
                                    <tr key={record._id} className="hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {record.userId}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-200">{record.name}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {record.gender}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {record.hall}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {record.date} {record.time}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {record.exitTime || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${record.status === 'Checked Out'
                                                ? 'bg-blue-900/20 text-blue-400 border border-blue-900/50'
                                                : 'bg-green-900/20 text-green-400 border border-green-900/50'
                                                }`}>
                                                {record.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            {!record.exitTime && (
                                                <button
                                                    onClick={() => handleCheckOut(record._id)}
                                                    className="text-red-400 hover:text-red-300 font-medium transition-colors"
                                                >
                                                    Check Out
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Log Attendance Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up">
                        <h3 className="text-xl font-bold text-white mb-4">Log Attendance</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">User ID</label>
                                <input
                                    type="text"
                                    value={newRecord.userId}
                                    onChange={(e) => setNewRecord({ ...newRecord, userId: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="e.g. 2104128 (YYDDRRR)"
                                />
                                <p className="text-xs text-gray-500 mt-1">Format: YYDDRRR (e.g. 2104128). Codes: 01(CE), 02(EEE), 03(ME), 04(CSE)</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Entry Time</label>
                                <input
                                    type="time"
                                    value={newRecord.time}
                                    onChange={(e) => setNewRecord({ ...newRecord, time: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                                <input
                                    type="text"
                                    value={newRecord.name}
                                    onChange={(e) => setNewRecord({ ...newRecord, name: e.target.value })}
                                    className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="Member Name"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Gender</label>
                                    <select
                                        value={newRecord.gender}
                                        onChange={(e) => setNewRecord({ ...newRecord, gender: e.target.value })}
                                        className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    >
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Hall</label>
                                    <select
                                        value={newRecord.hall}
                                        onChange={(e) => setNewRecord({ ...newRecord, hall: e.target.value })}
                                        className="w-full bg-gray-800 border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    >
                                        <option value="Muktijoddha Hall">Muktijoddha Hall</option>
                                        <option value="Kabi Kazi Nazrul Hall">Kabi Kazi Nazrul Hall</option>
                                        <option value="Shaheed Tarek Huda Hall">Shaheed Tarek Huda Hall</option>
                                        <option value="Dr. Qudrat-e-Khuda Hall">Dr. Qudrat-e-Khuda Hall</option>
                                        <option value="Shah Hall">Shah Hall</option>
                                        <option value="Abu Sayed Hall">Abu Sayed Hall</option>
                                        <option value="Samsen Nahar Hall">Samsen Nahar Hall</option>
                                        <option value="Sufia Kamal Hall">Sufia Kamal Hall</option>
                                        <option value="Taposhi Rabeya hall">Taposhi Rabeya hall</option>
                                    </select>
                                </div>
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
                                onClick={handleLogAttendance}
                                className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg shadow-blue-900/20 transition-all"
                            >
                                Log Entry
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Attendance;
