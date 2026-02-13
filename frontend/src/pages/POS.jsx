import React, { useEffect, useState, useRef } from 'react';
import ProductCard from './ProductCard';
import Cart from './Cart';
import { apiRequest } from '../api/api';
import { toast } from 'react-toastify';
import BarcodeScanner from '../components/BarcodeScanner';

const POS = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const barcodeRef = useRef(null);
  const pageSize = 12; // products per page

  // Load products with optional category filter
  const loadProducts = async (page = 1, category = '') => {
    try {
      const query = new URLSearchParams({ page, page_size: pageSize });
      if (category) query.append('category', category);
      if (searchTerm) query.append('search', searchTerm);

      const data = await apiRequest(`/products/?${query.toString()}`);
      setProducts(data.results || data);
      setFilteredProducts(data.results || data);
      setTotalPages(data.total_pages || 1);
      setCurrentPage(page);
    } catch (err) {
      toast.error('Failed to load products');
      console.error(err);
    }
  };

  // Load categories
  const loadCategories = async () => {
    try {
      const data = await apiRequest('/categories/');
      setCategories(data);
    } catch (err) {
      toast.error('Failed to load categories');
      console.error(err);
    }
  };

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  // Filter products when search or category changes
  useEffect(() => {
    loadProducts(1, selectedCategory);
  }, [searchTerm, selectedCategory]);

  // Add product to cart
  const addToCart = (product) => {
    const index = cartItems.findIndex(item => item.id === product.id);
    if (index >= 0) {
      const newCart = [...cartItems];
      newCart[index].quantity += 1;
      setCartItems(newCart);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  // Remove item from cart
  const removeFromCart = (index) => {
    const newCart = [...cartItems];
    const removedItem = newCart.splice(index, 1);
    setCartItems(newCart);
    toast.info(`${removedItem[0].name} removed from cart`);
  };

  // Change quantity
  const changeQuantity = (index, quantity) => {
    if (quantity < 1) return;
    const newCart = [...cartItems];
    newCart[index].quantity = quantity;
    setCartItems(newCart);
  };

  // Handle checkout
  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    try {
      const items = cartItems.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const res = await apiRequest('/transactions/', {
        method: 'POST',
        body: JSON.stringify({ items, payment_method: 'cash' })
      });

      toast.success(`Transaction successful! ID: ${res.transaction_id}`);
      setCartItems([]);
    } catch (err) {
      toast.error('Checkout failed');
      console.error(err);
    }
  };

  // Handle barcode input
  const handleBarcodeEnter = async (e) => {
    if (e.key === 'Enter') {
      const barcode = e.target.value.trim();
      if (!barcode) return;

      try {
        const product = await apiRequest(`/products/by_barcode/?barcode=${barcode}`);
        if (product) addToCart(product);
        else toast.error(`Product with barcode ${barcode} not found`);
      } catch (err) {
        toast.error('Error fetching product by barcode');
        console.error(err);
      }

      e.target.value = '';
      barcodeRef.current.focus();
    }
  };

  return (
    <div className="container-fluid mt-4">
      <h2>Point of Sale</h2>

      {/* Barcode Input */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Scan barcode here..."
          className="form-control"
          onKeyDown={handleBarcodeEnter}
          ref={barcodeRef}
        />
      </div>

      {/* Search & Category Filters */}
      <div className="d-flex mb-3 gap-2">
        <input
          type="text"
          placeholder="Search products..."
          className="form-control"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="form-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div className="row">
        {/* Product Grid */}
        <div className="col-md-8">
          <div className="row">
            {filteredProducts.map(product => (
              <div className="col-md-3 mb-3" key={product.id}>
                <ProductCard product={product} onAdd={addToCart} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-center mt-3 gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`btn btn-sm ${page === currentPage ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => loadProducts(page, selectedCategory)}
              >
                {page}
              </button>
            ))}
          </div>
        </div>

        {/* Cart */}
        <div className="col-md-4">
          <Cart
            cartItems={cartItems}
            onRemove={removeFromCart}
            onQuantityChange={changeQuantity}
          />
          <button className="btn btn-success w-100 mt-3" onClick={handleCheckout}>
            Complete Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default POS;
