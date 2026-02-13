// src/App.jsx

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/auth/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import POS from "./pages/POS";
import ProductPage from "./pages/ProductPage";
import Cart from "./pages/Cart";
import TransactionPage from "./pages/TransactionPage";
import UserPage from "./pages/UserPage";

import Sidebar from "./components/layout/Sidebar";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Toast from "./components/Shared/Toast";


// 🔹 Layout Wrapper
function AppLayout({ children }) {
  return (
    <div className="d-flex">
      <Sidebar />
      <div
        className="flex-grow-1 p-4"
        style={{ minHeight: "100vh", background: "#f4f6f9" }}
      >
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Toast />

      <Routes>

        {/* 🔓 PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        {/* 🔒 ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AppLayout>
                <UserPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />


        {/* 🔒 MANAGER ROUTES */}
        <Route
          path="/manager"
          element={
            <ProtectedRoute allowedRoles={["manager", "admin"]}>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />


        {/* 🔒 SHARED ROUTES (Admin + Manager + Cashier) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "manager", "cashier"]}>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/pos"
          element={
            <ProtectedRoute allowedRoles={["admin", "manager", "cashier"]}>
              <AppLayout>
                <POS />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
            <ProtectedRoute allowedRoles={["admin", "manager"]}>
              <AppLayout>
                <ProductPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute allowedRoles={["cashier", "admin"]}>
              <AppLayout>
                <Cart />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/transactions"
          element={
            <ProtectedRoute allowedRoles={["admin", "manager", "cashier"]}>
              <AppLayout>
                <TransactionPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />


        {/* 🔁 DEFAULT ROOT REDIRECT */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* ❌ 404 FALLBACK */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </Router>
  );
}

export default App;
