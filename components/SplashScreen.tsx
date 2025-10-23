import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-700 to-indigo-900 flex justify-center items-center">
      <div className="text-center text-white">
        <h1 className="text-9xl font-bold">Zyra</h1>
        <p className="text-3xl font-light mt-4 tracking-wider">Your Career. Accelerated.</p>
      </div>
    </div>
  );
};

export default SplashScreen;
