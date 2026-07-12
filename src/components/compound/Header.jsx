
import { TreePine } from "lucide-react";

function Header() {
  const handleLogout = () => {
    localStorage.clear();
    window.location.reload(true);
  };

  return (
    <header className="header">
      <div className="logo-container" onClick={() => window.location.href = "/"}>
        <TreePine className="logo-icon" />
        <span className="logo-text">Mywoods</span>
      </div>

      <nav>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/woods">Inventory</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/contact">Contact</a></li>
          {localStorage.getItem('token') ? (
            <li><a href="/cms" style={{ color: "var(--wood-accent)" }}>CMS</a></li>
          ) : (
            <li><a href="/login">Login</a></li>
          )}
        </ul>
      </nav>

      {localStorage.getItem('token') ? (
        <button className="header-btn" onClick={handleLogout}>Logout</button>
      ) : (
        <button className="header-btn" onClick={() => window.location.href = "/login"}>Login</button>
      )}
    </header>
  );
}

export default Header;