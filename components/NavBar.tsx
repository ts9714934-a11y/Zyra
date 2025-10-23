import React from 'react';
import HomeIcon from './icons/HomeIcon';
import BellIcon from './icons/BellIcon';
import LogoutIcon from './icons/LogoutIcon';
import UserIcon from './icons/UserIcon';

interface NavBarProps {
  showNotifications?: boolean;
  showProfile?: boolean;
  onNotificationClick?: () => void;
  notificationCount?: number;
  isViewingAs?: boolean;
  onGoBack?: () => void;
  onHomeClick?: () => void;
  onSwitchRole?: () => void;
  onProfileClick?: () => void;
  isAdmin?: boolean;
}

const NavBar: React.FC<NavBarProps> = ({
  showNotifications,
  showProfile,
  onNotificationClick,
  notificationCount = 0,
  isViewingAs = false,
  onGoBack,
  onHomeClick,
  onSwitchRole,
  onProfileClick,
  isAdmin = false,
}) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <button onClick={onHomeClick} className="flex-shrink-0 text-2xl font-bold text-purple-700">
            Zyra
          </button>
          
          {isViewingAs && (
            <button 
              onClick={onGoBack} 
              className="bg-yellow-400 text-black font-bold py-2 px-4 rounded-lg hover:bg-yellow-500 transition-colors text-sm flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15l-3-3m0 0l3-3m-3 3h8a5 5 0 000-10H6" /></svg>
              Back to Admin
            </button>
          )}

          <div className="flex items-center space-x-2">
            <button onClick={onHomeClick} title="Home" className="text-gray-600 hover:text-purple-700 p-2 rounded-full">
              <HomeIcon className="w-6 h-6" />
            </button>
            {showNotifications && (
              <button onClick={onNotificationClick} title="Notifications" className="relative text-gray-600 hover:text-purple-700 p-2 rounded-full">
                <BellIcon className="w-6 h-6" />
                {notificationCount > 0 && (
                  <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </button>
            )}
             {showProfile && (
                <button onClick={onProfileClick} title="Profile" className="text-gray-600 hover:text-purple-700 p-2 rounded-full">
                    <UserIcon className="w-6 h-6" />
                </button>
            )}
            {isAdmin && !isViewingAs && (
              <button onClick={onSwitchRole} title="Switch Role" className="text-gray-600 hover:text-purple-700 p-2 rounded-full">
                  <LogoutIcon className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;