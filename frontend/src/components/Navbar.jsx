import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4">
      <span className="navbar-brand fw-bold">SecureBank</span>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div className="fw-semibold">Admin User</div>
          <small className="text-muted">admin@securebank.com</small>
        </div>
        <button className="btn btn-outline-dark btn-sm">Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
