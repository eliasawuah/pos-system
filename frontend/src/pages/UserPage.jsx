// src/pages/UsersPage.js
import React from 'react';
import UserTable from '../components/Admin/UserTable';

const UsersPage = () => {
  return (
    <div>
      <h2>Users Management</h2>
      <UserTable />
    </div>
  );
};

export default UsersPage;
