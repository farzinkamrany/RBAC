import React, { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppStore } from "../app/store";
import { Action, Resource, Role, canAccess } from "../app/permissions";
import { getPermissions } from "../core/permissionRegistry";

interface Props {
  allowedRoles?: Role[];
  resource?: Resource;
  action?: Action;
  children: ReactNode;
}

const ProtectedRoute: React.FC<Props> = ({
  allowedRoles,
  resource,
  action,
  children,
}) => {
  const user = useAppStore((state) => state.user);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (resource && action) {
    const permitted = canAccess(user.role, resource, action, getPermissions());
    if (!permitted) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
