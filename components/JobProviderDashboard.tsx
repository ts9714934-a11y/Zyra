import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../App';
import { Job, JobType, JobCategory } from '../types';
import SliderButton from './SliderButton';
import SuccessOverlay from './SuccessOverlay';
import CrossIcon from './icons/CrossIcon';

const initialFormState = {
    title: '',
    companyName: '',
    location: '',
    skills: '',
    salaryRange: '',
    description: '',
    jobType: JobType.FullTime,
    category: JobCategory.IT,
};


const JobProviderDashboard: React.FC = () => {
    const context = useContext(AppContext);
    const [formData, setFormData] = useState(initialFormState);
    const [editingJob, setEditingJob] = useState<Job | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const formRef = useRef<HTMLDivElement>(null);

    if (!context) return null;
    const { addJob, jobs, updateJob, deleteJob } = context;

    useEffect(() => {
        if (editingJob) {
            setFormData({
                title: editingJob.title,
                companyName: editingJob.companyName,
                location: editingJob.location,
                jobType: editingJob.jobType,
                skills: editingJob.skills.join(', '),
                salaryRange: editingJob.salaryRange,
                description: editingJob.description,
                category: editingJob.category,
            });
            formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            setFormData(initialFormState);
        }
    }, [editingJob]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCancelEdit = () => {
        setEditingJob(null);
    };

    const handleDeleteJob = (jobId: string) => {
        deleteJob(jobId);
        setSuccessMessage('✅ Job deleted permanently.');
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
    };

    const handleSlideSuccess = () => {
        const jobData: Omit<Job, 'id' | 'postedAt'> = {
            ...formData,
            skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
            jobType: formData.jobType as JobType,
            category: formData.category as JobCategory,
        };
        
        if (editingJob) {
            updateJob(editingJob.id, jobData);
            setSuccessMessage('Job Updated Successfully!');
            setEditingJob(null);
        } else {
            addJob(jobData);
            setSuccessMessage('Job Posted Successfully!');
        }

        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
    };
    
    const isFormValid = Object.values(formData).every(value => typeof value === 'string' ? value.trim() !== '' : value !== '');

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow-sm p-4 sticky top-16 z-30">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-3xl font-bold">Provider Dashboard</h1>
                </div>
            </header>
            <main className="max-w-4xl mx-auto p-4">
                <div className="flex flex-col gap-8">
                    {/* Job Post Form */}
                    <div ref={formRef} className="bg-white p-8 rounded-lg shadow-md border border-gray-200 scroll-mt-20">
                        <h2 className="text-2xl font-bold mb-6">{editingJob ? 'Edit Job' : 'Post a New Job'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} className="w-full p-3 border rounded-lg col-span-2"/>
                            <input type="text" name="companyName" placeholder="Company Name" value={formData.companyName} onChange={handleChange} className="w-full p-3 border rounded-lg col-span-2"/>
                            <input type="text" name="location" placeholder="Location (e.g., Pune)" value={formData.location} onChange={handleChange} className="w-full p-3 border rounded-lg col-span-2"/>
                            <select name="jobType" value={formData.jobType} onChange={handleChange} className="w-full p-3 border rounded-lg bg-white">
                                {Object.values(JobType).map(jt => <option key={jt} value={jt}>{jt}</option>)}
                            </select>
                             <select name="category" value={formData.category} onChange={handleChange} className="w-full p-3 border rounded-lg bg-white">
                                {Object.values(JobCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                            <input type="text" name="skills" placeholder="Required Skills (comma-separated)" value={formData.skills} onChange={handleChange} className="w-full p-3 border rounded-lg col-span-2"/>
                            <input type="text" name="salaryRange" placeholder="Salary Range (e.g., ₹10,00,000 - ₹15,00,000 PA)" value={formData.salaryRange} onChange={handleChange} className="w-full p-3 border rounded-lg col-span-2"/>
                            <textarea name="description" placeholder="Job Description" value={formData.description} onChange={handleChange} className="w-full p-3 border rounded-lg col-span-2 h-32"></textarea>
                        </div>
                        <div className="mt-8 flex items-center gap-4">
                            <div className="flex-grow">
                                <SliderButton 
                                    onSlideSuccess={handleSlideSuccess} 
                                    disabled={!isFormValid} 
                                    text={editingJob ? 'Slide to Update Job' : 'Slide to Post Job'} 
                                />
                            </div>
                            {editingJob && (
                                <button onClick={handleCancelEdit} className="bg-gray-200 text-black font-bold py-3 px-6 rounded-full hover:bg-gray-300 transition-colors">
                                    Cancel
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Posted Jobs List */}
                    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
                        <h2 className="text-2xl font-bold mb-6">Your Posted Jobs</h2>
                        <div className="space-y-6">
                            {jobs.length > 0 ? [...jobs].sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime()).map(job => (
                                <div key={job.id} className="relative p-4 border border-gray-200 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                                    <button 
                                        onClick={() => handleDeleteJob(job.id)}
                                        className="absolute top-2 right-2 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition-colors z-10"
                                        aria-label={`Remove job post for ${job.title}`}
                                    >
                                        <CrossIcon className="w-4 h-4" />
                                    </button>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800 pr-8">{job.title}</h3>
                                        <p className="text-sm text-gray-500">{job.companyName} - {job.location}</p>
                                        <p className="text-sm text-gray-500">{job.jobType} | <span className="font-semibold text-green-600">{job.salaryRange}</span></p>
                                    </div>
                                    <div className="flex gap-2 self-end sm:self-center">
                                        <button onClick={() => setEditingJob(job)} className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors text-sm">Edit</button>
                                    </div>
                                </div>
                            )) : <p className="text-gray-500 text-center py-8">You haven't posted any jobs yet.</p>}
                        </div>
                    </div>
                </div>
            </main>
            {showSuccess && <SuccessOverlay message={successMessage} />}
        </div>
    );
};

export default JobProviderDashboard;