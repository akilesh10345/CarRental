import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import GoogleSignIn from "../components/GoogleSignIn";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";

function Login() {
  const { user, login } = useAuth();
  const { toast } = useUI();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to={from} replace />;

  function handleLogin(e) {
    e.preventDefault();
    const result = login({ email, password });
    if (!result.ok) return setError(result.error);
    toast(`Welcome back, ${result.name.split(" ")[0]}`);
  }

  return (
    <div className="page">
      <div className="auth-card card">
        <h1>Welcome back</h1>
        <p className="muted">Sign in to book cars and manage your trips.</p>

        <GoogleSignIn />
        <div className="divider"><span>or use your email</span></div>

        <form onSubmit={handleLogin}>
          <label className="field">
            <span>Email</span>
            <input className="input" type="email" autoComplete="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field">
            <span>Password</span>
            <input className="input" type="password" autoComplete="current-password" placeholder="Your password"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-block">Sign in</button>
        </form>

        <p className="auth-switch">New to DriveEasy? <Link to="/register" state={location.state}>Create an account</Link></p>
      </div>
    </div>
  );
}

export default Login;
