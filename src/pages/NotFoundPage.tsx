import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="section-container py-32 text-center">
      <span className="font-mono text-sm font-semibold text-[#2878D0]">
        404 — PAGE NOT FOUND
      </span>
      <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#E8EDF5]">
        This page does not exist.
      </h1>
      <p className="mt-3 text-[#E8EDF5]/70 max-w-md mx-auto">
        Return to the main portfolio page.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2878D0] hover:bg-[#2065B3] text-[#E8EDF5] text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Return Home
      </Link>
    </div>
  );
};
