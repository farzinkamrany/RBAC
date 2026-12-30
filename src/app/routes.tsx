import { Routes, Route, RouteObject } from "react-router-dom";
import Unauthorized from "../components/Unauthorized";
import ProtectedRoute from "../components/ProtectedRoute";
import { getModuleDefs } from "../core/moduleRegistry";
import { Role, Roles } from "../app/permissions";
import Home from "../pages/Home";

const MODULE_ROLE_GUARDS: Record<string, Role[]> = {
  products: [Roles.ADMIN, Roles.USER],
  users: [Roles.ADMIN],
};

function renderRoutes(routes: RouteObject[], allowedRoles?: Role[]) {
  return routes.map((route, index) => {
    const element = allowedRoles ? (
      <ProtectedRoute allowedRoles={allowedRoles}>
        {route.element}
      </ProtectedRoute>
    ) : (
      route.element
    );

    return <Route key={route.path ?? index} path={route.path} element={element} />;
  });
}

const AppRoutes = () => {
  const modules = getModuleDefs();
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {modules.map((module) => {
        if (!module.routes) return null;
        return renderRoutes(module.routes, MODULE_ROLE_GUARDS[module.name]);
      })}
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route
        path="*"
        element={
          <div className="text-center mt-10 text-gray-500">صفحه یافت نشد</div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
