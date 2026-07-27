import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-indigo-100" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-600" />
      </div>
      <p className="text-sm text-slate-500">Loading...</p>
    </div>
  );
};

export default Loader;
