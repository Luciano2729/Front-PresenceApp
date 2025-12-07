import React from 'react';
import QrScanner from '../QrScanner/QrScanner';

const Accueil = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-white pt-8">
      <h1 className="text-3xl font-bold text-red-600 mb-2">Accueil</h1>
      <h2 className="text-xl font-semibold text-red-500 mb-6">Scanner QR Code</h2>
      <div className="w-full ">
        <QrScanner />
      </div>
    </div>
  );
};

export default Accueil;