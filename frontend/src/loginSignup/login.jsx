import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";
import { useAppContext } from "../context/AppContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAppContext();

  const from = location.state?.from?.pathname || "/home";

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    login(form.email);
    navigate(from, { replace: true });
  };

  return (
    <AuthLayout title="Login to Mayuri">
      <div className="flex justify-end">
        <button
          onClick={() => navigate("/")}
          className="text-white text-2xl hover:text-orange-400"
        >
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <InputField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <button className="w-full bg-gradient-to-r from-primary-dark to-primary text-black font-semibold py-3 mt-4 rounded-full shadow-button-glow hover:-translate-y-0.5 transition">
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-orange-400 hover:underline">
            Sign Up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
