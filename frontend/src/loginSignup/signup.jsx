import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";
import { useAppContext } from "../context/appContext";
import { btnPrimary } from "../lib/ui";
import { validateSignup } from "../lib/validate";


const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { signup } = useAppContext();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const found = validateSignup(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      // GuestOnly in App.jsx then redirects to where the user was heading.
      await signup({ name: form.name.trim(), email: form.email.trim(), password: form.password });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Sign up for Mayuri" onClose={() => navigate("/")}>
      <form onSubmit={handleSubmit} noValidate>
        <InputField label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
        <InputField
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <InputField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />
        <InputField
          label="Confirm password"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />
        {error && (
          <p className="text-sm text-red-300 text-center" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className={`${btnPrimary} w-full mt-4`}>
          {busy ? "Creating your account…" : "Sign up"}
        </button>
        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" state={location.state} className="text-orange-400 hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Signup;
