import React, { useState } from "react";
import api from "../api";

const AvgRatingProducts = () => {
  const [season, setSeason] = useState("");
  const [minRating, setMinRating] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setResults([]);

    if (!season || !minRating) {
      setMessage("Please select a season and enter minimum average rating.");
      return;
    }

    try {
      // calls backend: GET /productsByAvgRating/:season/:minRating
      const res = await api.get(
        `/productsByAvgRating/${season}/${minRating}`
      );

      const list = res.data.results || [];
      setResults(list);

      if (list.length === 0) {
        setMessage("No products found for this condition.");
      }
    } catch (err) {
      console.error("FRONTEND AVG RATING ERROR:", err);
      const backendMessage =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message;
      setMessage(backendMessage || "Error fetching products.");
    }
  };

  return (
    <div className="container">
      <h2>Task 2.6 – Products by Average Customer Rating & Season</h2>
      <p style={{ fontSize: "0.9rem" }}>
        Shows all products in a season where the <strong>average customer rating</strong> meets a condition (e.g. ≥ 4).
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Season:</label>
          <select
            name="season"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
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
          <label>Minimum Avg Rating (≥):</label>
          <input
            type="number"
            step="0.1"
            name="minRating"
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            required
          />
        </div>

        <button type="submit">Get Products</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}

      {results.length > 0 && (
        <div style={{ marginTop: "15px", overflowX: "auto" }}>
          <h3>
            Products for {season} with avg rating ≥ {minRating}
          </h3>
          <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Avg Rating</th>
                <th>Product Category</th>
                <th>Units Sold</th>
                <th>Returns</th>
                <th>Revenue</th>
                <th>Customer Rating</th>
                <th>Stock Level</th>
                <th>Season</th>
                <th>Trend Score</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.productName}</td>
                  <td>{item.avgRating}</td>
                  <td>{item.productData?.productCategory}</td>
                  <td>{item.productData?.unitsSold}</td>
                  <td>{item.productData?.returns}</td>
                  <td>{item.productData?.revenue}</td>
                  <td>{item.productData?.customerRating}</td>
                  <td>{item.productData?.stockLevel}</td>
                  <td>{item.productData?.season}</td>
                  <td>{item.productData?.trendScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AvgRatingProducts;
