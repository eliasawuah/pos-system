import React from 'react';

const Checkout = ({ cartItems, setCartItems, showNotification }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const removeItem = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
    showNotification('Item removed from cart', 'success');
  };

  const completePayment = () => {
    if(cartItems.length === 0) return showNotification('Cart is empty', 'error');
    showNotification('Payment Completed', 'success');
    setCartItems([]);
  };

  return (
    <div className="card p-3 hardware-box cash-drawer">
      <h5>Cart</h5>
      <ul className="list-group mb-3">
        {cartItems.map((item, idx) => (
          <li key={idx} className="list-group-item d-flex justify-content-between">
            {item.name} <span>GHS {(item.price * item.quantity).toFixed(2)}</span>
            <button onClick={() => removeItem(idx)} className="btn btn-sm btn-danger">×</button>
          </li>
        ))}
      </ul>
      <h5 className="d-flex justify-content-between">
        <span>Total:</span> <span>GHS {total.toFixed(2)}</span>
      </h5>
      <button onClick={completePayment} className="btn btn-success w-100 mt-3">Complete Payment</button>
    </div>
  );
};

export default Checkout;
