import { useState, useEffect } from "react";
import { apiRequest } from "../api/api";
import ProductGrid from "../components/ProductGrid";
import Cart from "../components/Cart";
import BarcodeScanner from "../components/BarcodeScanner";
import { toast } from "react-toastify";

export default function Register() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  // ✅ Load Products
  const loadProducts = async () => {
    try {
      const data = await apiRequest("/products/", "GET");
      setProducts(data);
    } catch (error) {
      toast.error("Failed to load products");
    }
  };

  // ✅ Add to Cart
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // ✅ Complete Payment
  const completePayment = async () => {
    if (cart.length === 0) {
      toast.warning("Cart is empty");
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + parseFloat(item.price),
      0
    );

    try {
      await apiRequest("/transactions/", "POST", {
        items: cart,
        total_amount: total,
      });

      toast.success("Transaction successful 🎉");
      setCart([]);
    } catch (error) {
      toast.error("Transaction failed");
    }
  };

  return (
    <div className="container py-4">
      <h2>Checkout Register</h2>

      <div className="row">
        <div className="col-md-8">
          <ProductGrid
            products={products}
            addToCart={addToCart}
          />
        </div>

        <div className="col-md-4">
          <Cart
            cart={cart}
            completePayment={completePayment}
          />
          <BarcodeScanner addToCart={addToCart} />
        </div>
      </div>
    </div>
  );
}
