import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";
import { useAppContext } from "../context/appContext";
import { btnPrimary } from "../lib/ui";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAppContext();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email.trim() || !form.password) {
      setError("Please enter your email and password.");
      return;
    }
    setBusy(true);
    try {
      await login(form.email.trim(), form.password); // GuestOnly in App.jsx then redirects
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Login to Mayuri" onClose={() => navigate("/")}>
      {location.state?.reason === "checkout" && (
        <p className="mb-4 text-sm text-center text-accent">Log in to place your order. Your cart is saved.</p>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" />
        <InputField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
        />
        {error && (
          <p className="text-sm text-red-300 text-center" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className={`${btnPrimary} w-full mt-4`}>
          {busy ? "Logging in…" : "Login"}
        </button>
        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" state={location.state} className="text-orange-400 hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
