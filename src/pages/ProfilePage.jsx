import React from 'react';
import { useAuthStore } from '../store/authStore';

export default function ProfilePage() {
  const { user } = useAuthStore();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-text-primary mb-6">User Profile</h1>
      <div className="bg-surface p-6 rounded-card shadow-soft">
        <p className="text-text-secondary">Email: {user?.email}</p>
        <p className="text-text-secondary">Role: {user?.role}</p>
      </div>
    </div>
  );
}
