import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      <h1 className="display-4 text-danger mb-3">Unauthorized Access</h1>
      <p className="lead mb-4">
        Sorry, you don’t have permission to view this page.
      </p>

      <div className="d-flex gap-3">
        <Link to="/" className="btn btn-primary">
          Go to Home
        </Link>
        <Link to="/login" className="btn btn-outline-secondary">
          Login
        </Link>
      </div>
    </div>
  );
}
