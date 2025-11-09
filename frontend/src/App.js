import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import EquipmentList from "./pages/EquipmentList";
import RequestsPage from "./pages/RequestsPage";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  //console.log("Current user:", user);
  return (
    <BrowserRouter>

      <div>
        <Navbar user={user} onLogout={() => setUser(null)} />
        <Routes>
          <Route path="/" element={<EquipmentList user={user} />} />

          <Route path="/login" element={<LoginPage onLogin={setUser} />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Student & Staff access */}
          <Route
            path="/requests"
            element={
              <ProtectedRoute user={user} allowedRoles={["student", "staff", "admin"]}>
                <RequestsPage user={user} />
              </ProtectedRoute>
            }
          />

          {/* Admin access */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute user={user} allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      {user && (
        <div style={{ padding: 10 }}>
          <strong>Logged in as:</strong> {user.name} ({user.role})
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
