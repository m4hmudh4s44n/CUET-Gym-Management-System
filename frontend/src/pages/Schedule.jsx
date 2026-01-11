import React, { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import axios from 'axios';

const Schedule = () => {
    const [schedules, setSchedules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Order of days for sorting
    const daysOrder = { 'Sunday': 1, 'Monday': 2, 'Tuesday': 3, 'Wednesday': 4, 'Thursday': 5, 'Friday': 6, 'Saturday': 7 };

    useEffect(() => {
        const fetchSchedules = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/schedule');
                // Sort the schedules
                const sorted = response.data.sort((a, b) => {
                    return (daysOrder[a.day] || 99) - (daysOrder[b.day] || 99);
                });
                setSchedules(sorted);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching schedule:', err);
                setError('Failed to load schedule. Please try again later.');
                setLoading(false);
            }
        };

        fetchSchedules();
    }, []);

    return (
        <MainLayout>
            <div className="bg-black min-h-screen py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 animate-fade-in-up">
                        <h1 className="text-5xl font-bold text-white tracking-tight mb-4">
                            Gym Schedule
                        </h1>
                        <p className="max-w-xl mx-auto text-xl text-gray-400 font-light">
                            Find your time. Own your workout.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center text-white">Loading schedule...</div>
                    ) : error ? (
                        <div className="text-center text-red-400">{error}</div>
                    ) : schedules.length === 0 ? (
                        <div className="text-center text-gray-400">No schedule available yet.</div>
                    ) : (
                        <div className="space-y-8">
                            <div className="overflow-x-auto rounded-3xl border border-gray-800 shadow-2xl animate-fade-in-up delay-200">
                                <table className="w-full bg-gray-900/50 backdrop-blur-md text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 border-b border-gray-700">
                                            <th className="px-6 py-5 text-sm font-bold text-white uppercase tracking-wider">Day</th>
                                            <th className="px-6 py-5 text-sm font-bold text-blue-400 uppercase tracking-wider">Male Student</th>
                                            <th className="px-6 py-5 text-sm font-bold text-pink-400 uppercase tracking-wider">Female Student</th>
                                            <th className="px-6 py-5 text-sm font-bold text-green-400 uppercase tracking-wider">Teacher/Staff</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800">
                                        {schedules.map((schedule) => (
                                            <tr
                                                key={schedule._id}
                                                className="hover:bg-gray-800/50 transition-colors duration-200 group"
                                            >
                                                <td className="px-6 py-6 text-lg font-bold text-white group-hover:text-blue-200 transition-colors whitespace-nowrap">
                                                    {schedule.day}
                                                </td>
                                                <td className="px-6 py-6 text-gray-300 font-medium whitespace-pre-line">
                                                    {schedule.maleStudentTime || <span className="text-gray-600 italic">--</span>}
                                                </td>
                                                <td className="px-6 py-6 text-gray-300 font-medium whitespace-pre-line">
                                                    {schedule.femaleStudentTime || <span className="text-gray-600 italic">--</span>}
                                                </td>
                                                <td className="px-6 py-6 text-gray-300 font-medium whitespace-pre-line">
                                                    {schedule.staffTime || <span className="text-gray-600 italic">--</span>}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Special Note Section */}
                            <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 border border-gray-800 animate-fade-in-up delay-300">
                                <h3 className="text-xl font-bold text-white mb-4 bg-gray-800 inline-block px-4 py-2 rounded-lg">
                                    Special Note
                                </h3>
                                <ul className="list-disc list-inside text-gray-300 space-y-2 font-light">
                                    <li>Each person can practice in the gymnasium for a maximum of 1 hour daily.</li>
                                    <li>Except for weekly holidays, the gymnasium will remain closed on any government and university holidays.</li>
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default Schedule;
