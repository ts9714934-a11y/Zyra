import React, { useState, useEffect } from 'react';
import { Role, JobSeekerProfile, JobProviderProfile } from '../types';
import CrossIcon from './icons/CrossIcon';

interface UserProfileModalProps {
  role: Role.JobSeeker | Role.JobProvider;
  onClose: () => void;
}

const initialSeekerState: JobSeekerProfile = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  skills: [],
};

const initialProviderState: JobProviderProfile = {
  companyName: '',
  contactPerson: '',
  contactEmail: '',
  companyDescription: '',
};

const UserProfileModal: React.FC<UserProfileModalProps> = ({ role, onClose }) => {
  const [seekerProfile, setSeekerProfile] = useState<JobSeekerProfile>(initialSeekerState);
  const [providerProfile, setProviderProfile] = useState<JobProviderProfile>(initialProviderState);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (role === Role.JobSeeker) {
      const savedData = localStorage.getItem('jobSeekerProfile');
      if (savedData) {
        setSeekerProfile(JSON.parse(savedData));
      }
    } else if (role === Role.JobProvider) {
      const savedData = localStorage.getItem('jobProviderProfile');
      if (savedData) {
        setProviderProfile(JSON.parse(savedData));
      }
    }
  }, [role]);

  const handleSeekerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSeekerProfile(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSeekerSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skills = e.target.value.split(',').map(skill => skill.trim());
    setSeekerProfile(prev => ({ ...prev, skills }));
  };

  const handleProviderChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProviderProfile(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSave = () => {
    if (role === Role.JobSeeker) {
      localStorage.setItem('jobSeekerProfile', JSON.stringify(seekerProfile));
    } else {
      localStorage.setItem('jobProviderProfile', JSON.stringify(providerProfile));
    }
    setShowSuccess(true);
    setTimeout(() => {
        setShowSuccess(false);
    }, 2000);
  };

  const renderSeekerForm = () => (
    <div className="space-y-4">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Your Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" name="fullName" value={seekerProfile.fullName} onChange={handleSeekerChange} className="w-full p-2 border rounded-lg"/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" name="email" value={seekerProfile.email} onChange={handleSeekerChange} className="w-full p-2 border rounded-lg"/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" name="phone" value={seekerProfile.phone} onChange={handleSeekerChange} className="w-full p-2 border rounded-lg"/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input type="text" name="location" value={seekerProfile.location} onChange={handleSeekerChange} className="w-full p-2 border rounded-lg"/>
            </div>
             <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma-separated)</label>
                <input type="text" name="skills" value={seekerProfile.skills.join(', ')} onChange={handleSeekerSkillsChange} className="w-full p-2 border rounded-lg"/>
            </div>
        </div>
    </div>
  );

  const renderProviderForm = () => (
    <div className="space-y-4">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Company Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input type="text" name="companyName" value={providerProfile.companyName} onChange={handleProviderChange} className="w-full p-2 border rounded-lg"/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
                <input type="text" name="contactPerson" value={providerProfile.contactPerson} onChange={handleProviderChange} className="w-full p-2 border rounded-lg"/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                <input type="email" name="contactEmail" value={providerProfile.contactEmail} onChange={handleProviderChange} className="w-full p-2 border rounded-lg"/>
            </div>
            <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Description</label>
                <textarea name="companyDescription" value={providerProfile.companyDescription} onChange={handleProviderChange} className="w-full p-2 border rounded-lg h-28"/>
            </div>
        </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
            <CrossIcon className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold mb-6">Manage Profile</h2>
        
        {role === Role.JobSeeker ? renderSeekerForm() : renderProviderForm()}

        <div className="mt-8 flex justify-end items-center gap-4">
            {showSuccess && <p className="text-green-600 font-semibold animate-pulse">Profile Saved!</p>}
            <button
                onClick={handleSave}
                className="bg-purple-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-purple-700 transition-colors duration-300"
            >
                Save Changes
            </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal;