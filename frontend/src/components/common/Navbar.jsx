import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Resume Builder</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/builder">Builder</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
