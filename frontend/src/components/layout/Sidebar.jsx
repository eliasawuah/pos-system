// src/components/Shared/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  return (
    <div className="sidebar bg-dark text-white vh-100 p-3" style={{ width: '220px' }}>
      <h4 className="mb-4">POS System</h4>

      <nav className="nav flex-column">
        {/* Dashboard visible to admins */}
        {currentUser?.role === 'admin' && (
          <>
            <NavLink to="/dashboard" className="nav-link text-white mb-2" end>
              Dashboard
            </NavLink>
            <NavLink to="/admin/users" className="nav-link text-white mb-2">
              Users
            </NavLink>
            <NavLink to="/admin/products" className="nav-link text-white mb-2">
              Products
            </NavLink>
            <NavLink to="/admin/transactions" className="nav-link text-white mb-2">
              Transactions
            </NavLink>
          </>
        )}

        {/* Example: other roles like cashier could have limited links */}
        {currentUser?.role === 'cashier' && (
          <>
            <NavLink to="/" className="nav-link text-white mb-2" end>
              Sales
            </NavLink>
            <NavLink to="/transactions" className="nav-link text-white mb-2">
              Transactions
            </NavLink>
          </>
        )}

        <button
          className="btn btn-outline-light mt-4"
          onClick={() => {
            localStorage.removeItem('currentUser');
            localStorage.removeItem('authToken');
            window.location.href = '/login';
          }}
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
