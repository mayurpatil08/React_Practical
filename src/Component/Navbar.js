import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">IPL 2026</Link>
        <div>
          <Link className="nav-link d-inline text-white" to="/">Home</Link>
          <Link className="nav-link d-inline text-white" to="/teams">Teams</Link>
          <Link className="nav-link d-inline text-white" to="/history">History</Link>
          <Link className="nav-link d-inline text-white" to="/register">Register Now</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;