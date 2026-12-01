import { NavLink, useNavigate } from "react-router-dom";
import {
  CarFront, ClipboardList, HelpCircle, Heart, Info, LayoutDashboard, LogIn, LogOut, Mail, Tag
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCar } from "../context/CarContext";
import { useUI } from "../context/UIContext";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/cars", label: "Explore cars", icon: CarFront },
  { to: "/my-bookings", label: "My bookings", icon: ClipboardList },
  { to: "/wishlist", label: "Wishlist", icon: Heart, badge: true },
  { to: "/offers", label: "Offers", icon: Tag },
  { to: "/faq", label: "FAQ", icon: HelpCircle },
  { to: "/about", label: "About us", icon: Info },
  { to: "/contact", label: "Contact", icon: Mail }
];

function Sidebar() {
  const { user, logout } = useAuth();
  const { wishlist } = useCar();
  const { toast } = useUI();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast("You're signed out", "info");
    navigate("/");
  }

  return (
    <aside className="sidebar">
      <p className="sidebar-label">Menu</p>

      <nav className="sidebar-menu">
        {links.map(({ to, label, icon: Icon, end, badge }) => (
          <NavLink to={to} end={end} key={to}>
            <Icon size={19} />
            <span>{label}</span>
            {badge && wishlist.length > 0 && <em className="count">{wishlist.length}</em>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        {user ? (
          <button type="button" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Sign out</span>
          </button>
        ) : (
          <NavLink to="/login">
            <LogIn size={19} />
            <span>Sign in</span>
          </NavLink>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
