export default function ProductGrid({ products, addToCart }) {
  return (
    <div className="row g-3">
      {products.map((p) => (
        <div key={p.id} className="col-md-3">
          <div className="card p-3 text-center">
            <h6>{p.name}</h6>
            <p>GHS {p.price}</p>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => addToCart(p)}
            >
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
