import React from 'react';
import { usePermissions } from '../utils/permissions';

const PermissionGate = ({ permission, children, fallback = null }) => {
  const { hasPermission } = usePermissions();
  if (!hasPermission(permission)) return fallback;
  return children;
};

export default PermissionGate;
