import { NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  const getNavLinkClass = ({ isActive }) => {
    // Returns "nav-link active" if the link is active, otherwise just "nav-link"
    return isActive ? "nav-link active" : "nav-link";
  };

  return (
    <nav className="navbar">
      <NavLink to="/" className={getNavLinkClass}>
        Home
      </NavLink>

      <NavLink to="/about" className={getNavLinkClass}>
        About
      </NavLink>

      <NavLink to="/contact" className={getNavLinkClass}>
        Contact
      </NavLink>

      <NavLink to="/Github" className={getNavLinkClass}>
        Github
      </NavLink>
    </nav>
  );
}

export default Navbar;
