import React, { useState } from "react";
import api from "../api";

const AddProductForm = () => {
  const [formData, setFormData] = useState({
    productCategory: "",
    productName: "",
    unitsSold: "",
    returns: "",
    revenue: "",
    customerRating: "",
    stockLevel: "",
    season: "",
    trendScore: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      // Convert number fields
      const payload = {
        ...formData,
        unitsSold: Number(formData.unitsSold),
        returns: Number(formData.returns),
        revenue: Number(formData.revenue),
        customerRating: Number(formData.customerRating),
        stockLevel: Number(formData.stockLevel),
        trendScore: Number(formData.trendScore)
      };

      const res = await api.post("/addProduct", payload);
      setMessage(res.data.message || "Product added successfully!");

      // Clear form
      setFormData({
        productCategory: "",
        productName: "",
        unitsSold: "",
        returns: "",
        revenue: "",
        customerRating: "",
        stockLevel: "",
        season: "",
        trendScore: ""
      });
    } catch (err) {
  console.error("FRONTEND ERROR:", err);

  const backendMessage =
    err.response?.data?.error ||
    err.response?.data?.message ||
    err.message;

  setMessage(backendMessage || "Error adding product. Please try again.");
}

  };

  return (
    <div className="container">
      <h2>Task 2.1 – Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Product Category:</label>
          <input
            type="text"
            name="productCategory"
            value={formData.productCategory}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Product Name:</label>
          <input
            type="text"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Units Sold:</label>
          <input
            type="number"
            name="unitsSold"
            value={formData.unitsSold}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Returns:</label>
          <input
            type="number"
            name="returns"
            value={formData.returns}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Revenue:</label>
          <input
            type="number"
            step="0.01"
            name="revenue"
            value={formData.revenue}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Customer Rating:</label>
          <input
            type="number"
            step="0.1"
            name="customerRating"
            value={formData.customerRating}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Stock Level:</label>
          <input
            type="number"
            name="stockLevel"
            value={formData.stockLevel}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Season:</label>
          <select
            name="season"
            value={formData.season}
            onChange={handleChange}
            required
          >
            <option value="">Select Season</option>
            <option value="Spring">Spring</option>
            <option value="Summer">Summer</option>
            <option value="Autumn">Autumn</option>
            <option value="Winter">Winter</option>
          </select>
        </div>

        <div>
          <label>Trend Score:</label>
          <input
            type="number"
            step="0.01"
            name="trendScore"
            value={formData.trendScore}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Add Product</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
};

export default AddProductForm;
