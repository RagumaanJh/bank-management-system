import { Link } from "react-router-dom";

function Navbar() {
    const handleLogout = () => {
      localStorage.removeItem("auth");
        localStorage.removeItem("username");
       window.location.href = "/login";
    };
const adminName = localStorage.getItem("username");


  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4">
      <span className="navbar-brand fw-bold">SecureBank</span>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div className="fw-semibold">{adminName}</div>
        </div>
        <button className="btn btn-outline-dark btn-sm"  onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
