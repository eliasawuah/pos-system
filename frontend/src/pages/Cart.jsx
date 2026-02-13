import React, { useState, useEffect } from 'react';

const TAX_RATE = 0.12; // 12% tax example

const Cart = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {
  const [discount, setDiscount] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newTax = newSubtotal * TAX_RATE;
    const newTotal = newSubtotal + newTax - discount;

    setSubtotal(newSubtotal);
    setTax(newTax);
    setTotal(newTotal);
  }, [cartItems, discount]);

  return (
    <div className="card p-3">
      <h4>Cart</h4>
      {cartItems.length === 0 && <p>Cart is empty</p>}
      {cartItems.length > 0 && (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                    />
                  </td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => onRemoveItem(item.id)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mb-3">
            <label>Discount ($)</label>
            <input
              type="number"
              min="0"
              max={subtotal}
              className="form-control"
              value={discount}
              onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
            />
          </div>

          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Tax (12%): ${tax.toFixed(2)}</p>
          <h5>Total: ${total.toFixed(2)}</h5>
        </>
      )}
    </div>
  );
};

export default Cart;
