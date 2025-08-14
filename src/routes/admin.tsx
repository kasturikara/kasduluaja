import { Outlet, Route, Routes } from "react-router-dom";
import { AdminLayout } from "../layout";
import { DashboardPages, NotFoundPages } from "../pages";

const AdminRoutes = ({ user }: { user: UserProps }) => {
  return (
    <Routes>
      <Route
        element={
          <AdminLayout role={user.role}>
            <Outlet />
          </AdminLayout>
        }
      >
        <Route path="/" element={<DashboardPages user={user} />} />
        <Route path="/users" element={<div>Users Management</div>} />
        <Route path="/settings" element={<div>Settings</div>} />
      </Route>
      <Route path="*" element={<NotFoundPages />} />
    </Routes>
  );
};

export default AdminRoutes;
