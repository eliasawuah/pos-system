// src/components/auth/Login.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../api/api";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // ✅ Auto redirect if already logged in
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const token = localStorage.getItem("authToken");

    if (user && token) {
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "manager") {
        navigate("/manager");
      } else {
        navigate("/dashboard");
      }
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      toast.error("Please enter username and password");
      return;
    }

    setLoading(true);

    try {
      const data = await apiRequest("/auth/login/", "POST", form);

      // ✅ Store tokens
      localStorage.setItem("authToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);

      // ✅ Store user
      localStorage.setItem("currentUser", JSON.stringify(data.user));

      toast.success(`Welcome back ${data.user.username}!`);

      // ✅ Backend-controlled redirect
      navigate(data.redirect_url);

    } catch (error) {
      toast.error(
        error?.response?.data?.error ||
        "Invalid username or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-bg d-flex justify-content-center align-items-center vh-100">
      <div
        className="card shadow-lg p-5"
        style={{
          width: "400px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(15px)",
          WebkitBackdropFilter: "blur(15px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
        }}
      >
        <div className="text-center mb-4">
          <h3 className="fw-bold text-white">
            POS System
          </h3>
          <p className="text-light">
            Sign in to continue
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="form-control"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-bold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="text-center mt-4 text-white">
          <small>
            © {new Date().getFullYear()} POS System
          </small>
        </div>
      </div>
    </div>
  );
};

export default Login;
