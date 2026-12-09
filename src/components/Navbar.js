import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav">
      <h2 className="logo">Yojanny Nistal's Portfolio</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/Media">Insta</Link>

      </div>
    </nav>
  );
}

export default Navbar;