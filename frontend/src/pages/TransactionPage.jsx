// src/pages/TransactionsPage.js
import React from 'react';
import TransactionTable from '../components/Admin/TransactionTable';

const TransactionsPage = () => {
  return (
    <div>
      <h2>Transactions</h2>
      <TransactionTable />
    </div>
  );
};

export default TransactionsPage;
