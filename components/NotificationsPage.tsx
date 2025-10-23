import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import BellIcon from './icons/BellIcon';
import SuccessOverlay from './SuccessOverlay';
import TrashIcon from './icons/TrashIcon';

const NotificationsPage: React.FC = () => {
    const context = useContext(AppContext);
    const [showSuccess, setShowSuccess] = useState(false);

    if (!context) return null;
    const { applications, clearApplications } = context;

    const handleClearAll = () => {
        if (applications.length > 0 && clearApplications) {
            clearApplications();
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2000);
        }
    };

    return (
        <>
            <header className="bg-white shadow-sm p-4 sticky top-16 z-30">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <BellIcon className="w-8 h-8" />
                        All Notifications
                    </h1>
                </div>
            </header>
            <main className="max-w-4xl mx-auto p-4">
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-2xl font-bold">
                          Recent Applications
                      </h2>
                      <button
                          onClick={handleClearAll}
                          disabled={applications.length === 0}
                          className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center gap-2 hover:bg-red-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                          <TrashIcon className="w-4 h-4" />
                          Delete All
                      </button>
                    </div>

                    <div className="space-y-4 max-h-[80vh] overflow-y-auto">
                        {applications.length > 0 ? [...applications].sort((a, b) => b.appliedAt.getTime() - a.appliedAt.getTime()).map(app => (
                            <div key={app.id} className="p-4 border rounded-lg bg-gray-50 flex items-start gap-4">
                                <img src={app.applicantIconUrl} alt={app.fullName} className="w-12 h-12 rounded-full" />
                                <div>
                                    <p className="font-bold">{app.fullName} <span className="font-normal text-gray-600">applied for</span> {app.jobTitle}</p>
                                    <p className="text-sm text-gray-500">{app.email}</p>
                                    <p className="text-sm text-gray-500">Expected: {app.expectedSalary}</p>
                                    <p className="text-sm text-gray-500">Location: {app.currentLocation}</p>
                                </div>
                            </div>
                        )) : <p className="text-gray-500 text-center py-8">No applications yet.</p>}
                    </div>
                </div>
            </main>
            {showSuccess && <SuccessOverlay message="✅ All notifications deleted." />}
        </>
    );
};

export default NotificationsPage;