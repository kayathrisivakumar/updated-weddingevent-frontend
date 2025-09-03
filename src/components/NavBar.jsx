import { Navbar, Nav, Container, Dropdown } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth, ROLES } from "../contexts/AuthContext";
import "../assets/style.css";

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const roleLetter = user?.role ? user.role.charAt(0).toUpperCase() : "";

  const goToDashboard = () => {
    if (!user) return;
    switch (user.role) {
      case ROLES.PLANNER:
        navigate("/events");
        break;
      case ROLES.VENDOR:
        navigate("/vendor");
        break;
      case ROLES.ADMIN:
        navigate("/admin");
        break;
      default:
        navigate("/");
    }
  };

  return (
    <Navbar
      expand="lg"
      className={`${isHome ? "navbar-transparent" : "navbar-solid"}`}
      fixed="top"
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          style={{
            color: "#b76e79",
            fontFamily: "Great Vibes",
            fontSize: "2rem",
          }}
        >
          WeddingWise
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto fw-semibold align-items-center">
            <Nav.Link as={Link} to="/">Home</Nav.Link>

            {/* Show private links for logged-in users */}
            {user && (
              <>
                
                {/* Only planners see Budget */}
                {user.role === ROLES.PLANNER && (
                  <Nav.Link as={Link} to="/budget">Budget</Nav.Link>
                )}
                {user.role === ROLES.PLANNER && (
                <Nav.Link as={Link} to="/vendors">Vendors</Nav.Link>
                )}
              </>
            )}

            {/* Auth Links */}
            {user ? (
              <Dropdown align="end">
                <Dropdown.Toggle
                  variant="secondary"
                  id="dropdown-basic"
                  style={{
                    width: "35px",
                    height: "35px",
                    borderRadius: "50%",
                    backgroundColor: "#b76e79",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    border: "none",
                  }}
                >
                  {roleLetter}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item onClick={goToDashboard}>
                    Dashboard
                  </Dropdown.Item>
                
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={logout}>Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
