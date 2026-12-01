import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";

export const googleEnabled = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

export default function GoogleSignIn() {
  const { loginWithGoogle } = useAuth();
  const { theme, toast } = useUI();

  if (!googleEnabled) {
    return <p className="hint">Google sign-in is off. Add VITE_GOOGLE_CLIENT_ID to your .env file to turn it on.</p>;
  }

  return (
    <div className="google-wrap">
      <GoogleLogin
        onSuccess={(res) => {
          const result = loginWithGoogle(res.credential);
          if (result.ok) toast(`Welcome, ${result.name.split(" ")[0]}`);
          else toast(result.error, "error");
        }}
        onError={() => toast("Google sign-in didn't complete. Please try again.", "error")}
        theme={theme === "dark" ? "filled_black" : "outline"}
        shape="pill"
        width="320"
        text="continue_with"
      />
    </div>
  );
}
