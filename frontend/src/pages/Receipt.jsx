import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiRequest } from '../api/api';
import { toast } from 'react-toastify';

const Receipt = () => {
  const { transactionId } = useParams();
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReceipt = async () => {
      try {
        const data = await apiRequest(`/transactions/${transactionId}/receipt/`);
        setReceipt(data);
      } catch (err) {
        toast.error('Failed to fetch receipt');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReceipt();
  }, [transactionId]);

  const handlePrint = () => window.print();

  if (loading) return <p>Loading receipt...</p>;
  if (!receipt) return <p>No receipt found</p>;

  return (
    <div className="container mt-4">
      <h2>Receipt</h2>
      <div className="card p-3 mb-3">
        <h5>Transaction ID: {receipt.transaction_id}</h5>
        <p>Customer: {receipt.customer_name || 'Walk-in'}</p>
        <p>Date: {new Date(receipt.date).toLocaleString()}</p>

        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {receipt.items.map((item) => (
              <tr key={item.product_id}>
                <td>{item.product_name}</td>
                <td>{item.quantity}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p>Subtotal: ${receipt.subtotal.toFixed(2)}</p>
        <p>Tax: ${receipt.tax.toFixed(2)}</p>
        <p>Discount: -${receipt.discount.toFixed(2)}</p>
        <h5>Total Paid: ${receipt.total_amount.toFixed(2)}</h5>
        <p>Payment Method: {receipt.payment_method}</p>
      </div>

      <button className="btn btn-primary" onClick={handlePrint}>
        Print Receipt
      </button>
    </div>
  );
};

export default Receipt;
