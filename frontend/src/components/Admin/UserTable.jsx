import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../api/api';
import { toast } from 'react-toastify';

const PAGE_SIZE = 10;

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortField, setSortField] = useState('username');
  const [sortOrder, setSortOrder] = useState('asc');

  // Fetch users from API with pagination, search, and sorting
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const query = `?page=${page}&page_size=${PAGE_SIZE}&sort=${sortField}&order=${sortOrder}&search=${search}`;
      const data = await apiRequest(`/admin/users/${query}`);
      setUsers(data.results || []);
      setTotalPages(Math.ceil((data.count || 0) / PAGE_SIZE));
    } catch (err) {
      toast.error('Failed to fetch users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, sortField, sortOrder, search]);

  // Toggle ascending/descending sort
  const toggleSort = (field) => {
    if (sortField === field) setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortOrder('asc'); }
  };

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await apiRequest(`/admin/users/${id}/`, 'DELETE');
      toast.success('User deleted');
      fetchUsers();
    } catch {
      toast.error('Failed to delete user');
    }
  };

  // Save (create or update) user
  const handleSave = async () => {
    try {
      if (editingUser.id) {
        await apiRequest(`/admin/users/${editingUser.id}/`, 'PUT', editingUser);
        toast.success('User updated');
      } else {
        await apiRequest(`/admin/users/`, 'POST', editingUser);
        toast.success('User created');
      }
      setEditingUser(null);
      fetchUsers();
    } catch {
      toast.error('Failed to save user');
    }
  };

  // Open form to create a new user
  const handleCreateNew = () => {
    setEditingUser({ username: '', email: '', role: 'cashier' });
  };

  return (
    <div>
      <h3>Users</h3>

      {/* Search and Create New */}
      <div className="d-flex mb-2 gap-2">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="form-control"
        />
        <button className="btn btn-success" onClick={handleCreateNew}>+ Create New</button>
      </div>

      {/* User Table */}
      {loading ? <p>Loading...</p> : (
        <>
          <table className="table table-striped">
            <thead>
              <tr>
                <th onClick={() => toggleSort('username')} style={{ cursor: 'pointer' }}>
                  Username {sortField === 'username' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => toggleSort('email')} style={{ cursor: 'pointer' }}>
                  Email {sortField === 'email' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => toggleSort('role')} style={{ cursor: 'pointer' }}>
                  Role {sortField === 'role' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => setEditingUser(u)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span>Page {page} of {totalPages}</span>
            <button className="btn btn-outline-secondary" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </>
      )}

      {/* Edit/Create Form */}
      {editingUser && (
        <div className="card p-3 mt-3">
          <h5>{editingUser.id ? 'Edit User' : 'New User'}</h5>
          <input
            type="text"
            placeholder="Username"
            value={editingUser.username || ''}
            onChange={e => setEditingUser({ ...editingUser, username: e.target.value })}
            className="form-control mb-2"
          />
          <input
            type="email"
            placeholder="Email"
            value={editingUser.email || ''}
            onChange={e => setEditingUser({ ...editingUser, email: e.target.value })}
            className="form-control mb-2"
          />
          <select
            value={editingUser.role || 'cashier'}
            onChange={e => setEditingUser({ ...editingUser, role: e.target.value })}
            className="form-control mb-2"
          >
            <option value="admin">Admin</option>
            <option value="cashier">Cashier</option>
          </select>
          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={handleSave}>Save</button>
            <button className="btn btn-secondary" onClick={() => setEditingUser(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTable;
