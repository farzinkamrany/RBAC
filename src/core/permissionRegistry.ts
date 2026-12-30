import { Permission } from "../app/permissions";

const registry = new Map<string, Permission>();

const makeKey = (perm: Permission) => `${perm.resource}:${perm.action}`;

export const registerPermissions = (perms: Permission[]) => {
  for (const perm of perms) {
    const key = makeKey(perm);
    const existing = registry.get(key);
    if (!existing) {
      registry.set(key, { ...perm, allowedRoles: [...perm.allowedRoles] });
      continue;
    }
    const mergedRoles = Array.from(
      new Set([...existing.allowedRoles, ...perm.allowedRoles])
    );
    registry.set(key, { ...existing, allowedRoles: mergedRoles });
  }
};

export const getPermissions = (): Permission[] =>
  Array.from(registry.values()).map((p) => ({
    ...p,
    allowedRoles: [...p.allowedRoles],
  }));

export const clearPermissions = () => {
  registry.clear();
};
