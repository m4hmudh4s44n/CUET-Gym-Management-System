import React from 'react';
import Card from '../components/Card';

const Settings = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            <Card className="p-12 text-center text-gray-500">
                <span className="text-4xl block mb-4">⚙️</span>
                <p>System settings module coming soon.</p>
            </Card>
        </div>
    );
};

export default Settings;
