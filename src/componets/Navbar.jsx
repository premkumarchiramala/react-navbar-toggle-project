import { useState } from "react";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleLinkClick = (link) => {
    setActive(link);
    setMenuOpen(false);
  };

  const navLinks = ["home", "about", "services", "contact"];

  return (
    <nav className="navbar">
      <div className="logo">MyLogo</div>

      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? "✖" : "☰"}
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={`#${link}`}
              className={active === link ? "active-link" : ""}
              onClick={() => handleLinkClick(link)}
            >
              {link.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;