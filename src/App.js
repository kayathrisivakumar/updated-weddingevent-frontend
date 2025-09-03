import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useAuth, ROLES } from "./contexts/AuthContext";
import { AuthProvider } from "./contexts/AuthContext";
import PrivateRoute from "./routes/PrivateRoute";

import AppNavbar from "./components/NavBar";
import Footer from "./components/Footer"; 
import Home from "./pages/Home";
import Events from "./pages/Events";
import Vendor from "./pages/Vendor";
import Budget from "./pages/Budget";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";
import Admin from "./pages/Admin";
import VendorDashboard from "./pages/VendorDashboard";
import "./assets/style.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-wrapper">
          <AppNavbar />
          <div className="app-content">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />

              {/* Protected: any logged-in user */}
              <Route element={<PrivateRoute roles={[ROLES.PLANNER, ROLES.ADMIN, ROLES.VENDOR]} />}>
                <Route path="/events" element={<Events />} />
                <Route path="/vendors" element={<Vendor />} />
              </Route>

              <Route element={<PrivateRoute roles={[ROLES.PLANNER]} />}>
                <Route path="/budget" element={<Budget />} />
                 <Route path="/vendors" element={<Vendor />} />
              </Route>

              {/* Admin-only */}
              <Route element={<PrivateRoute roles={[ROLES.ADMIN]} />}>
                <Route path="/admin" element={<Admin/>} />
              </Route>

              {/* Vendor-only */}
              <Route element={<PrivateRoute roles={[ROLES.VENDOR]} />}>
                <Route path="/vendor" element={<VendorDashboard/>} />
              </Route>

              {/* Unauthorized page */}
              <Route path="/unauthorized" element={<Unauthorized />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
