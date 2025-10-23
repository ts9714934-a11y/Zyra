import React, { useState, useEffect, createContext, useCallback } from 'react';
import { Role, Job, Application, JobType, JobCategory } from './types';
import SplashScreen from './components/SplashScreen';
import RoleSelectionScreen from './components/RoleSelectionScreen';
import JobSeekerDashboard from './components/JobSeekerDashboard';
import JobProviderDashboard from './components/JobProviderDashboard';
import AdminDashboard from './components/AdminDashboard';
import NotificationsPage from './components/NotificationsPage';
import NavBar from './components/NavBar';
import UserProfileModal from './components/UserProfileModal';

// Sample Data
const initialJobs: Job[] = [
    {
        id: 'job-1',
        title: 'Senior React Developer',
        companyName: 'InfoTech India Pvt. Ltd.',
        location: 'Bengaluru',
        skills: ['React', 'TypeScript', 'Tailwind CSS'],
        salaryRange: '₹18,00,000 - ₹25,00,000 PA',
        description: 'Looking for an experienced React developer to build modern web applications.',
        jobType: JobType.FullTime,
        postedAt: new Date(),
        category: JobCategory.IT,
    },
    {
        id: 'job-2',
        title: 'Data Science Intern',
        companyName: 'Analytics Co.',
        location: 'Mumbai',
        skills: ['Python', 'Pandas', 'Scikit-learn'],
        salaryRange: '₹25,000 - ₹40,000 /month',
        description: 'An exciting internship opportunity for aspiring data scientists.',
        jobType: JobType.Internship,
        postedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
        category: JobCategory.IT,
    },
];

interface AppContextType {
    jobs: Job[];
    applications: Application[];
    addJob: (job: Omit<Job, 'id' | 'postedAt'>) => void;
    addApplication: (application: Omit<Application, 'id' | 'appliedAt' | 'applicantIconUrl'>) => void;
    updateJob: (jobId: string, jobData: Omit<Job, 'id' | 'postedAt'>) => void;
    deleteJob: (jobId: string) => void;
    setViewingRole: (role: Role.JobSeeker | Role.JobProvider | null) => void;
    clearApplications: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [role, setRole] = useState<Role | null>(() => {
        const savedRole = localStorage.getItem('userRole');
        try {
            if (savedRole) {
                const parsedRole = JSON.parse(savedRole) as Role;
                if (Object.values(Role).includes(parsedRole)) {
                    return parsedRole;
                }
            }
        } catch (error) {
            console.error("Failed to parse user role from localStorage", error);
        }
        return null;
    });
    
    const [viewingRole, setViewingRole] = useState<Role.JobSeeker | Role.JobProvider | null>(null);
    const [page, setPage] = useState<'dashboard' | 'notifications'>('dashboard');
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    
    const [jobs, setJobs] = useState<Job[]>(initialJobs);
    const [applications, setApplications] = useState<Application[]>([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleRoleSelect = (selectedRole: Role) => {
        setRole(selectedRole);
        localStorage.setItem('userRole', JSON.stringify(selectedRole));
        setViewingRole(null);
        setPage('dashboard');
    };

    const handleRoleReset = () => {
        setRole(null);
        localStorage.removeItem('userRole');
        setViewingRole(null);
        setPage('dashboard');
    }
    
    const addJob = useCallback((job: Omit<Job, 'id' | 'postedAt'>) => {
        const newJob: Job = {
            ...job,
            id: `job-${Date.now()}`,
            postedAt: new Date(),
        };
        setJobs(prevJobs => [newJob, ...prevJobs]);
    }, []);

    const updateJob = useCallback((jobId: string, jobData: Omit<Job, 'id' | 'postedAt'>) => {
        setJobs(prevJobs => prevJobs.map(job => 
            job.id === jobId 
                ? { ...job, ...jobData, postedAt: job.postedAt }
                : job
        ));
    }, []);

    const deleteJob = useCallback((jobId: string) => {
        setJobs(prevJobs => prevJobs.filter(job => job.id !== jobId));
        setApplications(prevApps => prevApps.filter(app => app.jobId !== jobId));
    }, []);

    const addApplication = useCallback((application: Omit<Application, 'id' | 'appliedAt' | 'applicantIconUrl'>) => {
        const newApplication: Application = {
            ...application,
            id: `app-${Date.now()}`,
            appliedAt: new Date(),
            applicantIconUrl: `https://i.pravatar.cc/150?u=${Date.now()}`
        };
        setApplications(prevApps => [newApplication, ...prevApps]);
    }, []);

    const clearApplications = useCallback(() => {
        setApplications([]);
    }, []);
    
    const appContextValue: AppContextType = {
        jobs,
        applications,
        addJob,
        addApplication,
        updateJob,
        deleteJob,
        setViewingRole,
        clearApplications,
    };

    const renderContent = () => {
        if (isLoading) return <SplashScreen />;
        if (!role) return <RoleSelectionScreen onRoleSelect={handleRoleSelect} />;

        const isViewingAs = role === Role.Admin && viewingRole !== null;
        
        const handleHomeClick = () => {
            setPage('dashboard');
            if (role === Role.Admin) {
                setViewingRole(null);
            }
        };

        const handleGoBack = () => {
            setViewingRole(null);
            setPage('dashboard');
        };
        
        const effectiveRole = isViewingAs ? viewingRole : role;
        let dashboard;

        switch (effectiveRole) {
            case Role.JobSeeker:
                dashboard = <JobSeekerDashboard />;
                break;
            case Role.JobProvider:
                dashboard = <JobProviderDashboard />;
                break;
            case Role.Admin:
                dashboard = <AdminDashboard />;
                break;
            default:
                return <RoleSelectionScreen onRoleSelect={handleRoleSelect} />;
        }

        const navBar = (
            <NavBar 
                showNotifications={(role === Role.JobProvider) || (role === Role.Admin && viewingRole === Role.JobProvider)}
                showProfile={(role !== Role.Admin || isViewingAs)}
                onNotificationClick={() => setPage('notifications')}
                onHomeClick={handleHomeClick}
                onSwitchRole={handleRoleReset}
                onProfileClick={() => setIsProfileModalOpen(true)}
                notificationCount={applications.length}
                isViewingAs={isViewingAs}
                onGoBack={handleGoBack}
                isAdmin={role === Role.Admin}
            />
        );
        
        if (page === 'notifications' && role !== Role.JobSeeker && !(role === Role.Admin && viewingRole === Role.JobSeeker)) {
            return <>{navBar}<NotificationsPage /></>;
        }

        const profileModal = isProfileModalOpen && (effectiveRole === Role.JobSeeker || effectiveRole === Role.JobProvider) ? (
            <UserProfileModal role={effectiveRole} onClose={() => setIsProfileModalOpen(false)} />
        ) : null;

        return <>{navBar}{dashboard}{profileModal}</>;
    };

    return (
        <AppContext.Provider value={appContextValue}>
            <div className="min-h-screen bg-gray-50">
                {renderContent()}
            </div>
        </AppContext.Provider>
    );
};

export default App;