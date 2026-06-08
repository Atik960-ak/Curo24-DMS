import React from 'react';
import { useUser } from '@/contexts/UserContext';
import { AlertCircle } from 'lucide-react';

const RoleGuard = ({ children, permissions = [], requireAll = false, fallback = null }) => {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = useUser();

  if (permissions.length === 0) {
    return <>{children}</>;
  }

  const hasAccess = requireAll 
    ? hasAllPermissions(permissions)
    : hasAnyPermission(permissions);

  if (!hasAccess) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center p-8 bg-destructive/10 rounded-lg border border-destructive/20">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Access Denied</h3>
          <p className="text-sm text-muted-foreground">
            You don't have permission to access this feature.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default RoleGuard;