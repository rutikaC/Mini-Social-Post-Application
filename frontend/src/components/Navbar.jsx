
import { Link } from "react-router-dom";
import { Home, PlusSquare, UserCircle, LogOut } from "lucide-react";
import "./Navbar.css";

const Navbar = ({ user, onLogout, onCreatePost }) => {
  return (
    <header className="navbar">
      {/* logo */}
      <Link to="/" className="navbar-logo">
        Social<span>Connect</span>
      </Link>

      {/* navigation */}
      <nav className="navbar-links">
        <Link to="/" className="nav-link">
          <Home size={20} />
          <span>Home</span>
        </Link>

        <button
          type="button"
          className="nav-link"
          onClick={onCreatePost}
        >
          <Link to="/">
          <PlusSquare size={20} />
          <span>Create Post</span>
          </Link>
        </button>
      </nav>

      {/* user Profile */}
      <div className="navbar-profile">
        <UserCircle size={26} />

        <span className="navbar-username">
          {user?.username || "User"}
        </span>

        <button
          type="button"
          className="logout-btn"
          onClick={onLogout}
          title="Logout"
        >
          <LogOut size={19} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
