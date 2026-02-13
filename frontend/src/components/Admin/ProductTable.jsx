import React, { useEffect, useState } from "react";
import { apiRequest } from "../../api/api";
import { toast } from "react-toastify";

const PAGE_SIZE = 10;

const ProductTable = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [ordering, setOrdering] = useState("name"); // DRF ordering

  // Fetch products from DRF backend
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const query = `?page=${page}&page_size=${PAGE_SIZE}&search=${search}&ordering=${ordering}`;
      const data = await apiRequest(`/api/admin/products/${query}`);

      setProducts(data.results || []);
      setTotalPages(Math.ceil((data.count || 0) / PAGE_SIZE));
    } catch (err) {
      toast.error("Failed to fetch products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, search, ordering]);

  // Toggle DRF ordering
  const toggleSort = (field) => {
    if (ordering === field) {
      setOrdering(`-${field}`); // descending
    } else if (ordering === `-${field}`) {
      setOrdering(field); // ascending
    } else {
      setOrdering(field); // default ascending
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await apiRequest(`/api/admin/products/${id}/`, "DELETE");
      toast.success("Product deleted");
      fetchProducts();
    } catch {
      toast.error("Failed to delete product");
    }
  };

  // Save (create or update)
  const handleSave = async () => {
    try {
      if (editingProduct.id) {
        await apiRequest(
          `/api/admin/products/${editingProduct.id}/`,
          "PUT",
          editingProduct
        );
        toast.success("Product updated");
      } else {
        await apiRequest(
          `/api/admin/products/`,
          "POST",
          editingProduct
        );
        toast.success("Product created");
      }

      setEditingProduct(null);
      fetchProducts();
    } catch {
      toast.error("Failed to save product");
    }
  };

  const handleCreateNew = () => {
    setEditingProduct({ name: "", price: 0, stock: 0 });
  };

  return (
    <div>
      <h3>Products</h3>

      {/* Search + Create */}
      <div className="d-flex mb-2 gap-2">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="form-control"
        />
        <button className="btn btn-success" onClick={handleCreateNew}>
          + Create New
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className="table table-striped">
            <thead>
              <tr>
                <th
                  onClick={() => toggleSort("name")}
                  style={{ cursor: "pointer" }}
                >
                  Name {ordering === "name" ? "▲" : ordering === "-name" ? "▼" : ""}
                </th>
                <th
                  onClick={() => toggleSort("price")}
                  style={{ cursor: "pointer" }}
                >
                  Price {ordering === "price" ? "▲" : ordering === "-price" ? "▼" : ""}
                </th>
                <th
                  onClick={() => toggleSort("stock")}
                  style={{ cursor: "pointer" }}
                >
                  Stock {ordering === "stock" ? "▲" : ordering === "-stock" ? "▼" : ""}
                </th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>${parseFloat(p.price).toFixed(2)}</td>
                  <td>{p.stock}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => setEditingProduct(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <button
              className="btn btn-outline-secondary"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              className="btn btn-outline-secondary"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Edit/Create Form */}
      {editingProduct && (
        <div className="card p-3 mt-3">
          <h5>{editingProduct.id ? "Edit Product" : "New Product"}</h5>

          <input
            type="text"
            placeholder="Name"
            value={editingProduct.name}
            onChange={(e) =>
              setEditingProduct({
                ...editingProduct,
                name: e.target.value,
              })
            }
            className="form-control mb-2"
          />

          <input
            type="number"
            step="0.01"
            placeholder="Price"
            value={editingProduct.price}
            onChange={(e) =>
              setEditingProduct({
                ...editingProduct,
                price: e.target.value,
              })
            }
            className="form-control mb-2"
          />

          <input
            type="number"
            placeholder="Stock"
            value={editingProduct.stock}
            onChange={(e) =>
              setEditingProduct({
                ...editingProduct,
                stock: e.target.value,
              })
            }
            className="form-control mb-2"
          />

          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={handleSave}>
              Save
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setEditingProduct(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductTable;
