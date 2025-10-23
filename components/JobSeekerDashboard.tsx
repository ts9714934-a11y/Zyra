import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { Job, JobType, Application } from '../types';
import SliderButton from './SliderButton';
import SuccessOverlay from './SuccessOverlay';
import { CATEGORIES } from './categories';
import ResumeBuilderModal from './ResumeBuilderModal';
import DocumentTextIcon from './icons/DocumentTextIcon';

const JobCard: React.FC<{ job: Job; onApply: (job: Job) => void }> = ({ job, onApply }) => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                <p className="text-md text-purple-700 font-semibold">{job.companyName}</p>
                <p className="text-sm text-gray-500">{job.location}</p>
            </div>
            <span className="text-xs font-medium bg-purple-100 text-purple-800 px-2 py-1 rounded-full">{job.jobType}</span>
        </div>
        <p className="text-gray-700 my-4">{job.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
            {job.skills.map(skill => (
                <span key={skill} className="bg-gray-200 text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full">{skill}</span>
            ))}
        </div>
        <div className="flex justify-between items-center">
            <p className="text-lg font-semibold text-green-600">{job.salaryRange}</p>
            <button
                onClick={() => onApply(job)}
                className="bg-yellow-400 text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-500 transition-colors duration-300"
            >
                Apply
            </button>
        </div>
    </div>
);

const ApplyModal: React.FC<{ job: Job; onClose: () => void; onSubmit: (app: Omit<Application, 'id' | 'appliedAt' | 'applicantIconUrl'>) => void }> = ({ job, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({ fullName: '', expectedSalary: '', email: '', resume: null as File | null, currentLocation: '' });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, files } = e.target;
        if (name === 'resume' && files) {
            setFormData(prev => ({ ...prev, resume: files[0] }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };
    
    const handleSlideSuccess = () => {
        if(formData.resume) {
            onSubmit({
                jobId: job.id,
                jobTitle: job.title,
                ...formData,
                resume: formData.resume,
            });
        } else {
            alert('Please upload your resume.');
        }
    };
    
    const isFormValid = formData.fullName && formData.expectedSalary && formData.email && formData.resume && formData.currentLocation;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">&times;</button>
                <h2 className="text-2xl font-bold mb-2">Apply for {job.title}</h2>
                <p className="text-gray-600 mb-6">{job.companyName}</p>
                <form className="space-y-4">
                    <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} className="w-full p-3 border rounded-lg" required/>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">₹</span>
                        <input type="text" name="expectedSalary" placeholder="Expected Salary (e.g., 50,000 /month)" onChange={handleChange} className="w-full p-3 pl-8 border rounded-lg" required/>
                    </div>
                    <input type="email" name="email" placeholder="E-mail ID" onChange={handleChange} className="w-full p-3 border rounded-lg" required/>
                    <input type="text" name="currentLocation" placeholder="Current Location (e.g., Mumbai)" onChange={handleChange} className="w-full p-3 border rounded-lg" required/>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Resume</label>
                        <input type="file" name="resume" onChange={handleChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-50 file:text-yellow-700 hover:file:bg-yellow-100" required/>
                    </div>
                    <div className="pt-4">
                         <SliderButton onSlideSuccess={handleSlideSuccess} disabled={!isFormValid} text="Slide to Apply" />
                    </div>
                </form>
            </div>
        </div>
    );
};


const JobSeekerDashboard: React.FC = () => {
    const context = useContext(AppContext);
    const [applyingJob, setApplyingJob] = useState<Job | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]['value']>('ALL');
    const [isResumeBuilderOpen, setIsResumeBuilderOpen] = useState(false);

    if (!context) return null;

    const { jobs, addApplication } = context;
    
    const handleApply = (job: Job) => {
        setApplyingJob(job);
    };

    const handleSubmitApplication = (appData: Omit<Application, 'id' | 'appliedAt' | 'applicantIconUrl'>) => {
        addApplication(appData);
        setApplyingJob(null);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
    };

    const filteredJobs = selectedCategory === 'ALL'
        ? jobs
        : jobs.filter(job => job.category === selectedCategory);


    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow-sm p-4 sticky top-16 z-30">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-center">
                        <h1 className="text-3xl font-bold">Find Your Next Job</h1>
                        <button
                            onClick={() => setIsResumeBuilderOpen(true)}
                            className="bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 flex items-center gap-2"
                        >
                            <DocumentTextIcon className="w-5 h-5" />
                            Resume Builder
                        </button>
                    </div>
                    {/* Filters Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <input type="text" placeholder="Job title, keywords..." className="p-3 border rounded-lg"/>
                        <input type="text" placeholder="Location (e.g., Delhi)" className="p-3 border rounded-lg"/>
                        <select className="p-3 border rounded-lg bg-white">
                            <option>All Job Types</option>
                            {Object.values(JobType).map(jt => <option key={jt}>{jt}</option>)}
                        </select>
                    </div>
                </div>
            </header>
            <main className="max-w-6xl mx-auto p-4">
                <div className="mb-8">
                    <h2 className="text-xl font-bold mb-4 text-gray-800">Categories</h2>
                    <div className="flex gap-4 pb-4 -mx-4 px-4 overflow-x-auto">
                        {CATEGORIES.map(({ name, value, Icon }) => (
                            <button
                                key={name}
                                onClick={() => setSelectedCategory(value)}
                                className={`
                                    flex flex-col items-center justify-center p-4 rounded-lg border-2 w-32 flex-shrink-0
                                    transition-all duration-200
                                    ${selectedCategory === value
                                        ? 'bg-purple-100 border-purple-600 text-purple-700 shadow-lg'
                                        : 'bg-white border-gray-200 text-gray-700 hover:border-purple-400 hover:bg-purple-50'
                                    }
                                `}
                            >
                                <Icon className="w-8 h-8 mb-2" />
                                <span className="font-semibold text-sm text-center">{name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    {filteredJobs.length > 0 ? filteredJobs.map(job => (
                        <JobCard key={job.id} job={job} onApply={handleApply} />
                    )) : (
                         <div className="text-center py-16 bg-white rounded-lg shadow-md border border-gray-200">
                          <p className="text-gray-500 text-lg">No jobs found in this category.</p>
                        </div>
                    )}
                </div>
            </main>
            {applyingJob && <ApplyModal job={applyingJob} onClose={() => setApplyingJob(null)} onSubmit={handleSubmitApplication} />}
            {showSuccess && <SuccessOverlay message="Application Sent Successfully!" />}
            {isResumeBuilderOpen && <ResumeBuilderModal onClose={() => setIsResumeBuilderOpen(false)} />}
        </div>
    );
};

export default JobSeekerDashboard;