import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Role } from '../types';
import BriefcaseIcon from './icons/BriefcaseIcon';
import BuildingIcon from './icons/BuildingIcon';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 flex items-center gap-4">
        <div className="bg-purple-100 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-gray-600 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
    const context = useContext(AppContext);

    if (!context) return null;
    const { jobs, applications, setViewingRole } = context;

    const activeSeekers = 1; 
    const activeProviders = 1;

    return (
        <>
            <header className="bg-white shadow-sm p-4 sticky top-16 z-30">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                </div>
            </header>
            <main className="max-w-6xl mx-auto p-4">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Platform Statistics</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard title="Active Job Seekers" value={activeSeekers} icon={<BriefcaseIcon className="w-6 h-6 text-purple-600"/>} />
                        <StatCard title="Active Job Providers" value={activeProviders} icon={<BuildingIcon className="w-6 h-6 text-purple-600"/>} />
                        <StatCard title="Total Job Listings" value={jobs.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>} />
                        <StatCard title="Total Applications" value={applications.length} icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>} />
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Manage Views</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <button 
                            onClick={() => setViewingRole(Role.JobSeeker)}
                            className="bg-white p-8 rounded-lg shadow-md border border-gray-200 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors"
                        >
                            <BriefcaseIcon className="w-16 h-16 text-indigo-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900">View as Job Seeker</h3>
                            <p className="text-gray-500 mt-1">See the platform from a job seeker's perspective.</p>
                        </button>
                        <button 
                            onClick={() => setViewingRole(Role.JobProvider)}
                            className="bg-white p-8 rounded-lg shadow-md border border-gray-200 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors"
                        >
                            <BuildingIcon className="w-16 h-16 text-indigo-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-900">View as Job Provider</h3>
                            <p className="text-gray-500 mt-1">Access and manage the job provider dashboard.</p>
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
};

export default AdminDashboard;
