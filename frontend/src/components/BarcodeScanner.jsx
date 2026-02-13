import React, { useRef, useState } from "react";

const BarcodeScanner = ({ addItemToCart }) => {
  const inputRef = useRef();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleScan = async (barcode) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `http://localhost:8000/api/products/barcode/${barcode}/`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            // Add Authorization header if using JWT
            // "Authorization": `Bearer ${localStorage.getItem("access")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Product not found");
      }

      const product = await response.json();

      addItemToCart({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        quantity: 1,
      });

      inputRef.current.value = "";
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const barcode = inputRef.current.value.trim();
      if (barcode && !loading) {
        handleScan(barcode);
      }
    }
  };

  return (
    <div className="d-flex flex-column align-items-center gap-3">
      
      {/* Hardware UI mock */}
      <div
        className="hardware-box"
        style={{ width: "150px", height: "80px" }}
      ></div>
      <div className="hardware-box scanner"></div>

      {/* Input Field */}
      <input
        ref={inputRef}
        className="form-control mt-2"
        placeholder="Scan barcode..."
        onKeyDown={handleKeyDown}
        autoFocus
      />

      {/* Status Messages */}
      {loading && <small className="text-primary">Scanning...</small>}
      {error && <small className="text-danger">{error}</small>}
    </div>
  );
};

export default BarcodeScanner;
