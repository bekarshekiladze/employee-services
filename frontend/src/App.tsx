import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";
import UserPage from "./pages/UserPage";
import NotFoundPage from "./pages/NotFoundPage";
import { AuthProvider } from "./contexts/AuthContext";
// import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedLayout from "./components/ProtectedLayout";
import RequireRole from "./components/RequireRole";
import ForbiddenPage from "./pages/ForbiddenPage";

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* protected */}
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/users/:id" element={<UserPage />} />

            {/* + role based route */}
            <Route element={<RequireRole roles={["Admin"]} />}>
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>
          {/* unprotected */}
          <Route path="/sign-in" element={<LoginPage />} />
          <Route path="/403" element={<ForbiddenPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
