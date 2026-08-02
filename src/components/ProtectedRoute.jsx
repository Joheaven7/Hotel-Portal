import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { usePermissions } from '../utils/permissions';

export default function ProtectedRoute({ children }) {
  const { token, isInitialized } = useAuthStore();
  if (!isInitialized) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  return token ? children : <Navigate to="/login" replace />;
}

export function RoleRoute({ allowedRoles, children }) {
  const { user, isInitialized } = useAuthStore();
  if (!isInitialized) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return allowedRoles.includes(user.role) ? children : <Navigate to="/dashboard" replace />;
}

export function PermissionRoute({ permission, children }) {
  const { user, isInitialized } = useAuthStore();
  const { hasPermission } = usePermissions();
  if (!isInitialized) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return hasPermission(permission) ? children : <Navigate to="/dashboard" replace />;
}
