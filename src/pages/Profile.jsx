import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useCar } from "../context/CarContext";
import { useUI } from "../context/UIContext";

function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { bookings, wishlist } = useCar();
  const { toast } = useUI();
  const navigate = useNavigate();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || "");

  function handleSave(e) {
    e.preventDefault();
    if (!name.trim()) return toast("Name can't be empty", "error");
    updateProfile({ name: name.trim(), phone: phone.trim() });
    toast("Profile saved");
  }

  function handleLogout() {
    logout();
    toast("You're signed out", "info");
    navigate("/");
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Profile</h1>
        <p>Manage your account details.</p>
      </header>

      <div className="profile-layout">
        <section className="card profile-card">
          <Avatar user={user} size={84} />
          <h2>{user.name}</h2>
          <p className="muted">{user.email}</p>
          <span className="badge badge-static">{user.provider === "google" ? "Signed in with Google" : "Email account"}</span>
          <div className="profile-stats">
            <div><strong>{bookings.length}</strong><span>Bookings</span></div>
            <div><strong>{wishlist.length}</strong><span>Saved cars</span></div>
          </div>
          <button type="button" className="btn btn-ghost btn-block" onClick={handleLogout}>Sign out</button>
        </section>

        <form className="card" onSubmit={handleSave}>
          <h2 className="card-title">Account details</h2>
          <label className="field">
            <span>Full name</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className="field">
            <span>Email</span>
            <input className="input" value={user.email} disabled />
          </label>
          <label className="field">
            <span>Phone number</span>
            <input className="input" type="tel" placeholder="98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <button type="submit" className="btn">Save changes</button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
