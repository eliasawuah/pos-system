import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../api/api';
import { toast } from 'react-toastify';

const PAGE_SIZE = 10;

const TransactionTable = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortField, setSortField] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');

  // Fetch transactions from API with pagination, search, and sorting
  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const query = `?page=${page}&page_size=${PAGE_SIZE}&sort=${sortField}&order=${sortOrder}&search=${search}`;
      const data = await apiRequest(`/admin/transactions/${query}`);
      setTransactions(data.results || []);
      setTotalPages(Math.ceil((data.count || 0) / PAGE_SIZE));
    } catch (err) {
      toast.error('Failed to fetch transactions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [page, sortField, sortOrder, search]);

  // Toggle ascending/descending sort
  const toggleSort = (field) => {
    if (sortField === field) setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortOrder('asc'); }
  };

  return (
    <div>
      <h3>Transactions</h3>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search transactions..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        className="form-control mb-2"
      />

      {/* Table */}
      {loading ? <p>Loading...</p> : (
        <>
          <table className="table table-striped">
            <thead>
              <tr>
                <th onClick={() => toggleSort('id')} style={{ cursor: 'pointer' }}>
                  ID {sortField === 'id' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => toggleSort('cashier')} style={{ cursor: 'pointer' }}>
                  Cashier {sortField === 'cashier' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => toggleSort('total_amount')} style={{ cursor: 'pointer' }}>
                  Total {sortField === 'total_amount' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => toggleSort('created_at')} style={{ cursor: 'pointer' }}>
                  Date {sortField === 'created_at' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.cashier}</td>
                  <td>${t.total_amount.toFixed(2)}</td>
                  <td>{new Date(t.created_at).toLocaleString()}</td>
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
    </div>
  );
};

export default TransactionTable;
