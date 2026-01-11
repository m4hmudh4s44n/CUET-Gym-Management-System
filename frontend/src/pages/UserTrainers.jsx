import React from 'react';
import MainLayout from '../layouts/MainLayout';

const UserTrainers = () => {
    const trainersList = [
        {
            id: 1,
            name: 'Sarah Johnson',
            specialty: 'Yoga & Pilates',
            status: 'Available',
            imageUrl: 'https://dummyimage.com/500x500/cccccc/ffffff&text=No+Image'
        },
        {
            id: 2,
            name: 'Mike Tyson',
            specialty: 'HIIT & Boxing',
            status: 'Booked',
            imageUrl: '/trainers/mike.png'
        },
        {
            id: 3,
            name: 'Emily Davis',
            specialty: 'Strength Training',
            status: 'Available',
            imageUrl: 'https://dummyimage.com/500x500/cccccc/ffffff&text=No+Image'
        },
        {
            id: 4,
            name: 'John Doe',
            specialty: 'CrossFit',
            status: 'Away',
            imageUrl: '/trainers/john.png'
        },
        {
            id: 5,
            name: 'Jessica Smith',
            specialty: 'Zumba & Dance',
            status: 'Available',
            imageUrl: 'https://dummyimage.com/500x500/cccccc/ffffff&text=No+Image'
        },
        {
            id: 6,
            name: 'David Wilson',
            specialty: 'Spinning',
            status: 'Booked',
            imageUrl: '/trainers/david.png'
        },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available': return 'bg-green-900/30 text-green-400 border border-green-900';
            case 'Booked': return 'bg-red-900/30 text-red-400 border border-red-900';
            case 'Away': return 'bg-gray-800 text-gray-400 border border-gray-700';
            default: return 'bg-gray-800 text-gray-400 border border-gray-700';
        }
    };

    return (
        <MainLayout>
            <div className="bg-black min-h-screen py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 animate-fade-in-up">
                        <h1 className="text-5xl font-bold text-white tracking-tight mb-4">
                            Expert Trainers
                        </h1>
                        <p className="max-w-xl mx-auto text-xl text-gray-400 font-light">
                            Meet our certified professionals ready to guide you.
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
                        {trainersList.map((trainer, index) => (
                            <div key={trainer.id} className={`bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:transform hover:-translate-y-1 animate-fade-in-up delay-${(index % 3 + 1) * 100}`}>
                                <div className="text-center">
                                    <div className="h-80 w-full mb-6 overflow-hidden">
                                        <img
                                            src={trainer.imageUrl}
                                            alt={trainer.name}
                                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="px-6 pb-8">
                                        <h3 className="text-3xl font-bold text-white mb-2">{trainer.name}</h3>
                                        <p className="text-blue-400 font-medium mb-6 text-lg">{trainer.specialty}</p>
                                        <div className="flex justify-center">
                                            <span className={`px-6 py-2 rounded-full text-sm font-semibold tracking-wide ${getStatusColor(trainer.status)}`}>
                                                {trainer.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default UserTrainers;
