import React, { ReactNode } from "react";
import { useAppStore } from "../app/store";
import { Action, Resource, canAccess } from "../app/permissions";
import { getPermissions } from "../core/permissionRegistry";

interface PermissionGateProps {
  resource: Resource;
  action: Action;
  fallback?: ReactNode;
  children: ReactNode;
}

const PermissionGate: React.FC<PermissionGateProps> = ({
  resource,
  action,
  fallback = null,
  children,
}) => {
  const role = useAppStore((state) => state.user?.role ?? null);
  const allowed = canAccess(role, resource, action, getPermissions());
  return <>{allowed ? children : fallback}</>;
};

export default PermissionGate;
