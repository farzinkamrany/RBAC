import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import PermissionGate from "../components/PermissionGate";
import { useAppStore } from "../app/store";
import { Action, Resource, Roles } from "../app/permissions";
import {
  clearPermissions,
  getPermissions,
  registerPermissions,
} from "../core/permissionRegistry";

describe("RBAC guards & permission registry", () => {
  beforeEach(() => {
    clearPermissions();
    registerPermissions([
      {
        resource: Resource.Products,
        action: Action.Read,
        allowedRoles: [Roles.ADMIN, Roles.USER],
      },
      {
        resource: Resource.Products,
        action: Action.Write,
        allowedRoles: [Roles.ADMIN],
      },
    ]);
    useAppStore.setState({
      user: {
        id: 1,
        name: "Admin",
        email: "admin@example.com",
        role: Roles.ADMIN,
      },
    });
  });

  test("deduplicates permissions and merges allowedRoles", () => {
    registerPermissions([
      {
        resource: Resource.Products,
        action: Action.Write,
        allowedRoles: [Roles.ADMIN, Roles.USER],
      },
    ]);
    const perms = getPermissions();
    expect(perms).toHaveLength(2);
    const writePerm = perms.find(
      (p) => p.resource === Resource.Products && p.action === Action.Write
    );
    expect(writePerm?.allowedRoles).toEqual([Roles.ADMIN, Roles.USER]);
  });

  test("redirects unauthenticated user to home", () => {
    useAppStore.setState({ user: null });
    render(
      <MemoryRouter initialEntries={["/secret"]}>
        <Routes>
          <Route path="/" element={<div>Login Page</div>} />
          <Route
            path="/secret"
            element={
              <ProtectedRoute allowedRoles={[Roles.ADMIN]}>
                <div>Secret Content</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  test("redirects unauthorized role to /unauthorized", () => {
    useAppStore.setState({
      user: {
        id: 2,
        name: "User",
        email: "user@example.com",
        role: Roles.USER,
      },
    });
    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/unauthorized" element={<div>Unauthorized</div>} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute resource={Resource.Products} action={Action.Write}>
                <div>Admin Editor</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText("Unauthorized")).toBeInTheDocument();
  });

  test("PermissionGate renders children only when permitted", () => {
    useAppStore.setState({
      user: {
        id: 2,
        name: "User",
        email: "user@example.com",
        role: Roles.USER,
      },
    });
    const { rerender } = render(
      <PermissionGate
        resource={Resource.Products}
        action={Action.Write}
        fallback={<span>Read Only</span>}
      >
        <button>Edit Product</button>
      </PermissionGate>
    );
    expect(screen.getByText("Read Only")).toBeInTheDocument();
    expect(screen.queryByText("Edit Product")).not.toBeInTheDocument();

    useAppStore.setState({
      user: {
        id: 1,
        name: "Admin",
        email: "admin@example.com",
        role: Roles.ADMIN,
      },
    });
    rerender(
      <PermissionGate
        resource={Resource.Products}
        action={Action.Write}
        fallback={<span>Read Only</span>}
      >
        <button>Edit Product</button>
      </PermissionGate>
    );
    expect(screen.getByText("Edit Product")).toBeInTheDocument();
  });
});
