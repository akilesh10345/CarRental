import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import GoogleSignIn from "../components/GoogleSignIn";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";

function Register() {
  const { user, register, login } = useAuth();
  const { toast } = useUI();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  if (user) return <Navigate to={from} replace />;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function handleRegister(e) {
    e.preventDefault();
    if (form.password !== form.confirm) return setError("Passwords don't match.");
    const result = register(form);
    if (!result.ok) return setError(result.error);
    login({ email: form.email, password: form.password });
    toast("Account created");
  }

  return (
    <div className="page">
      <div className="auth-card card">
        <h1>Create your account</h1>
        <p className="muted">Join DriveEasy and book your first car in minutes.</p>

        <GoogleSignIn />
        <div className="divider"><span>or sign up with email</span></div>

        <form onSubmit={handleRegister}>
          <label className="field">
            <span>Full name</span>
            <input className="input" autoComplete="name" placeholder="Your name" value={form.name} onChange={set("name")} required />
          </label>
          <label className="field">
            <span>Email</span>
            <input className="input" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required />
          </label>
          <label className="field">
            <span>Password</span>
            <input className="input" type="password" autoComplete="new-password" placeholder="At least 6 characters" minLength={6} value={form.password} onChange={set("password")} required />
          </label>
          <label className="field">
            <span>Confirm password</span>
            <input className="input" type="password" autoComplete="new-password" placeholder="Repeat your password" minLength={6} value={form.confirm} onChange={set("confirm")} required />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-block">Create account</button>
        </form>

        <p className="auth-switch">Already have an account? <Link to="/login" state={location.state}>Sign in</Link></p>
      </div>
    </div>
  );
}

export default Register;
