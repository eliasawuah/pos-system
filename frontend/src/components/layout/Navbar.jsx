import React from 'react';
import { Link } from 'react-router-dom';
import { logout } from '../../api/api';

const Navbar = () => {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Mobbik POS</Link>
        {currentUser && (
          <div className="ms-auto d-flex gap-3">
            {currentUser.role === 'admin' && <Link className="nav-link text-light" to="/admin">Admin</Link>}
            <Link className="nav-link text-light" to="/dashboard">Dashboard</Link>
            <button className="btn btn-outline-light btn-sm" onClick={logout}>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
