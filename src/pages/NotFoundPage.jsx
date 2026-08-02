import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-text-secondary mb-8">Page not found</p>
      <button
        onClick={() => navigate('/dashboard')}
        className="bg-primary text-white px-6 py-2 rounded-btn hover:bg-primary/90"
      >
        Go to Dashboard
      </button>
    </div>
  );
}
