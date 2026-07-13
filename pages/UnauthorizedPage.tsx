import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldX, ArrowLeft } from 'lucide-react';

const UnauthorizedPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShieldX size={40} className="text-red-600" />
        </div>
        
        <h1 className="text-3xl font-black text-zinc-800 mb-4 uppercase tracking-tight">
          Access Denied
        </h1>
        
        <p className="text-zinc-500 mb-8 font-medium">
          You don't have permission to access this page. Contact your administrator if you believe this is an error.
        </p>
        
        <Link 
          to="/dashboard"
          className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-red-700 transition-all"
        >
          <ArrowLeft size={14} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default UnauthorizedPage;