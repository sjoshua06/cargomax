import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import PortalLayout from "./components/PortalLayout";
import LoginPage from "./pages/LoginPage";
import LocationsPage from "./pages/LocationsPage";
import LocationUploadPage from "./pages/LocationUploadPage";
import AdminUsersPage from "./pages/AdminUsersPage";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="portal-loading">Loading CargoMax Portal…</div>;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          element={
            <ProtectedRoute>
              <PortalLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/locations/:code/upload" element={<LocationUploadPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/locations" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
