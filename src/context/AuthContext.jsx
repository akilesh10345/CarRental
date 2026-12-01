import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "driveeasy_users";
const SESSION_KEY = "driveeasy_session";

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Reads the claims inside a Google ID token (a JWT).
// Demo only: a real app must verify this token on a server.
function decodeJwt(token) {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const json = decodeURIComponent(
    atob(payload).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
  );
  return JSON.parse(json);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION_KEY, null));

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }, [user]);

  function register({ name, email, password }) {
    const users = read(USERS_KEY, []);
    const clean = email.trim().toLowerCase();
    if (users.some((u) => u.email === clean)) return { ok: false, error: "This email is already registered. Try logging in." };
    users.push({ id: Date.now(), name: name.trim(), email: clean, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { ok: true };
  }

  function login({ email, password }) {
    const clean = email.trim().toLowerCase();
    const found = read(USERS_KEY, []).find((u) => u.email === clean && u.password === password);
    if (!found) return { ok: false, error: "Email or password is incorrect." };
    setUser({ id: found.id, name: found.name, email: found.email, provider: "email" });
    return { ok: true, name: found.name };
  }

  function loginWithGoogle(credential) {
    try {
      const p = decodeJwt(credential);
      setUser({ id: p.sub, name: p.name, email: p.email.toLowerCase(), picture: p.picture, provider: "google" });
      return { ok: true, name: p.name };
    } catch {
      return { ok: false, error: "Google sign-in failed. Please try again." };
    }
  }

  function updateProfile(changes) {
    setUser((current) => ({ ...current, ...changes }));
  }

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, register, login, loginWithGoogle, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
