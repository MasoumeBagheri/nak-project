import { Navigate, Outlet } from "react-router-dom";

import { useAuthStore } from "../../store/authStore";
import { Sidebar } from "../sidebar/sidebar";

const ProtectedLayout = () => {
  const accessToken = useAuthStore((state) => state.accessToken);

  if (!accessToken) {
    return <Navigate to="/signin" replace />;
  }

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "1rem" }}>
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedLayout;
