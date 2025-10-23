import React, { useState } from 'react';
import { Role } from '../types';
import BriefcaseIcon from './icons/BriefcaseIcon';
import BuildingIcon from './icons/BuildingIcon';
import ShieldCheckIcon from './icons/ShieldCheckIcon';

interface AdminLoginModalProps {
  onSubmit: (password: string) => void;
  onClose: () => void;
}

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ onSubmit, onClose }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '2AUBZ7') {
      onSubmit(password);
    } else {
      setError('Incorrect password. Please try again.');
      setPassword('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-sm relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-2xl font-bold text-gray-500 hover:text-gray-800">&times;</button>
        <h2 className="text-2xl font-bold mb-4 text-center">Admin Access</h2>
        <p className="text-gray-600 mb-6 text-center">Enter the password to continue.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            placeholder="Password"
            className={`w-full p-3 border rounded-lg text-center ${error ? 'border-red-500' : 'border-gray-300'}`}
            autoFocus
          />
          {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
          <button type="submit" className="w-full bg-purple-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-800 transition-colors duration-300 mt-6">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};


interface RoleSelectionScreenProps {
  onRoleSelect: (role: Role) => void;
}

const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({ onRoleSelect }) => {
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [animatingRole, setAnimatingRole] = useState<Role.JobSeeker | Role.JobProvider | null>(null);


  const handleAdminSubmit = () => {
    onRoleSelect(Role.Admin);
    setShowAdminModal(false);
  };

  const handleRoleClick = (role: Role.JobSeeker | Role.JobProvider) => {
    if (animatingRole) return;
    setAnimatingRole(role);
    setTimeout(() => {
      onRoleSelect(role);
    }, 500);
  }

  return (
    <>
      <style>{`
        @keyframes role-select-animation {
          0% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 0 rgba(147, 51, 234, 0);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 25px 10px rgba(147, 51, 234, 0.4);
          }
          100% {
            transform: scale(1.1);
            opacity: 0;
            box-shadow: 0 0 30px 15px rgba(147, 51, 234, 0);
          }
        }
        .animate-role-select {
          animation: role-select-animation 0.5s ease-in-out forwards;
        }
        @keyframes fade-out-other {
          to {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        .animate-fade-out-other {
          animation: fade-out-other 0.5s ease-in-out forwards;
        }
      `}</style>
      <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
        <h1 className="text-4xl font-bold text-black mb-2">Welcome to Zyra</h1>
        <p className="text-lg text-gray-600 mb-12">Please select your role to continue.</p>
        <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-8">
          <button
            onClick={() => handleRoleClick(Role.JobSeeker)}
            disabled={!!animatingRole}
            className={`group w-64 h-64 p-6 bg-white border-4 border-gray-400 rounded-lg shadow-lg flex flex-col items-center justify-center transition-all duration-300 
              ${!animatingRole ? 'hover:bg-gray-200 hover:shadow-2xl transform hover:-translate-y-2' : 'cursor-default'}
              ${animatingRole === Role.JobSeeker ? 'animate-role-select' : ''}
              ${animatingRole && animatingRole !== Role.JobSeeker ? 'animate-fade-out-other' : ''}
            `}
          >
            <BriefcaseIcon className="w-24 h-24 text-black transition-colors duration-300" />
            <span className="mt-4 text-2xl font-bold text-black">Job Seekers</span>
          </button>
          <button
            onClick={() => handleRoleClick(Role.JobProvider)}
            disabled={!!animatingRole}
            className={`group w-64 h-64 p-6 bg-white border-4 border-gray-400 rounded-lg shadow-lg flex flex-col items-center justify-center transition-all duration-300
              ${!animatingRole ? 'hover:bg-gray-200 hover:shadow-2xl transform hover:-translate-y-2' : 'cursor-default'}
              ${animatingRole === Role.JobProvider ? 'animate-role-select' : ''}
              ${animatingRole && animatingRole !== Role.JobProvider ? 'animate-fade-out-other' : ''}
            `}
          >
            <BuildingIcon className="w-24 h-24 text-black transition-colors duration-300" />
            <span className="mt-4 text-2xl font-bold text-black">Job Providers</span>
          </button>
          <button
            onClick={() => setShowAdminModal(true)}
            disabled={!!animatingRole}
            className={`group w-64 h-64 p-6 bg-white border-4 border-gray-400 rounded-lg shadow-lg flex flex-col items-center justify-center transition-all duration-300 
              ${!animatingRole ? 'hover:bg-gray-200 hover:shadow-2xl transform hover:-translate-y-2' : 'cursor-default'}
              ${animatingRole ? 'animate-fade-out-other' : ''}
            `}
          >
            <ShieldCheckIcon className="w-24 h-24 text-black transition-colors duration-300" />
            <span className="mt-4 text-2xl font-bold text-black">Admin Portal</span>
          </button>
        </div>
      </div>
      {showAdminModal && <AdminLoginModal onSubmit={handleAdminSubmit} onClose={() => setShowAdminModal(false)} />}
    </>
  );
};

export default RoleSelectionScreen;