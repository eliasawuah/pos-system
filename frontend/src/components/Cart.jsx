export default function Cart({ cart, completePayment }) {
  const total = cart.reduce(
    (sum, item) => sum + parseFloat(item.price),
    0
  );

  return (
    <div className="card p-3">
      <h5>Cart</h5>
      <ul className="list-group mb-3">
        {cart.map((item, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between">
            {item.name}
            <span>GHS {item.price}</span>
          </li>
        ))}
      </ul>

      <h5>Total: GHS {total.toFixed(2)}</h5>
      <button className="btn btn-success w-100 mt-3" onClick={completePayment}>
        Complete Payment
      </button>
    </div>
  );
}
