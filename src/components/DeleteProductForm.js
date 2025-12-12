import React, { useState } from "react";
import api from "../api";

const DeleteProductForm = () => {
  const [productName, setProductName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!productName.trim()) {
      setMessage("Please enter a product name.");
      return;
    }

    try {
      const res = await api.post("/deleteProduct", { productName });
      setMessage(res.data.message || "Product deleted successfully.");
    } catch (err) {
      console.error("FRONTEND DELETE ERROR:", err);

      const backendMessage =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message;

      setMessage(backendMessage || "Error deleting product. Please try again.");
    }
  };

  return (
    <div className="container" style={{ marginTop: "30px" }}>
      <h2>Task 2.4 – Delete Product</h2>
      <p style={{ fontSize: "0.9rem" }}>
        Enter the <strong>Product Name</strong> of the record you want to delete.
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Product Name:</label>
          <input
            type="text"
            name="productName"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>

        <button type="submit">Delete Product</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
};

export default DeleteProductForm;
