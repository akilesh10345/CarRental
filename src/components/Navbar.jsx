import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, ClipboardList, Heart, LogOut, Moon, Search, Sun, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";

export function Avatar({ user, size = 38 }) {
  const style = { width: size, height: size };
  if (user?.picture) {
    return <img className="avatar" style={style} src={user.picture} alt="" referrerPolicy="no-referrer" />;
  }
  return (
    <span className="avatar avatar-initial" style={style}>
      {user?.name ? user.name.trim()[0].toUpperCase() : <UserRound size={18} />}
    </span>
  );
}

function Navbar() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme, toast } = useUI();

  useEffect(() => {
    function close(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/cars?search=${encodeURIComponent(search.trim())}`);
  }

  function handleLogout() {
    logout();
    setOpen(false);
    toast("You're signed out", "info");
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link to="/" className="nav-brand">
        <span className="brand-icon">D</span>
        <span>DriveEasy</span>
      </Link>

      <form className="nav-search" onSubmit={handleSearch} role="search">
        <Search size={18} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search cars or brands"
          aria-label="Search cars or brands"
        />
      </form>

      <div className="nav-action">
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {user ? (
          <div className="profile-menu" ref={menuRef}>
            <button type="button" className="profile" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
              <Avatar user={user} />
              <span className="profile-info">
                <strong>{user.name}</strong>
                <small>{user.email}</small>
              </span>
              <ChevronDown size={16} />
            </button>

            {open && (
              <div className="dropdown">
                <Link to="/profile" onClick={() => setOpen(false)}><UserRound size={16} />Profile</Link>
                <Link to="/my-bookings" onClick={() => setOpen(false)}><ClipboardList size={16} />My bookings</Link>
                <Link to="/wishlist" onClick={() => setOpen(false)}><Heart size={16} />Wishlist</Link>
                <button type="button" onClick={handleLogout}><LogOut size={16} />Sign out</button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" className="nav-signin">Sign in</Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;
