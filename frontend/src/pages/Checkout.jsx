import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../api/api';
import { toast } from 'react-toastify';

const TAX_RATE = 0.12; // 12% tax example

const Checkout = ({ cartItems }) => {
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [discount, setDiscount] = useState(0); // optional discount
  const [loading, setLoading] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const totalAmount = subtotal + tax - discount;

  const handleCheckout = async () => {
    if (!cartItems.length) {
      toast.error('Cart is empty');
      return;
    }

    if (totalAmount <= 0) {
      toast.error('Invalid total amount');
      return;
    }

    setLoading(true);
    try {
      const items = cartItems.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const res = await apiRequest('/transactions/', {
        method: 'POST',
        body: JSON.stringify({
          customer_name: customerName,
          payment_method: paymentMethod,
          discount,
          tax,
          total_amount: totalAmount,
          items
        }),
      });

      toast.success('Transaction completed!');
      navigate(`/receipt/${res.transaction_id}`);
    } catch (err) {
      console.error(err);
      toast.error('Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Checkout</h2>

      <div className="mb-3">
        <label>Customer Name (optional)</label>
        <input
          type="text"
          className="form-control"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Payment Method</label>
        <select
          className="form-select"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="mobile">Mobile</option>
        </select>
      </div>

      <div className="mb-3">
        <label>Discount ($)</label>
        <input
          type="number"
          className="form-control"
          value={discount}
          min={0}
          max={subtotal}
          onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
        />
      </div>

      <div className="mb-3">
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Tax (12%): ${tax.toFixed(2)}</p>
        <h5>Total: ${totalAmount.toFixed(2)}</h5>
      </div>

      <button
        className="btn btn-success"
        onClick={handleCheckout}
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Finalize Transaction'}
      </button>
    </div>
  );
};

export default Checkout;
