import React, { useState } from "react";
import api from "../api";

const FilterProducts = () => 
    {
  const [season, setSeason] = useState("");
  const [minUnits, setMinUnits] = useState("");
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => 
    {
    e.preventDefault();
    setMessage("");
    setProducts([]);

    if (!season || !minUnits) 
        {
      setMessage("Please select a season and enter minimum units sold.");
      return;
    }

    try 
    {
      const res = await api.get(`/filterProducts/${season}/${minUnits}`);

      setProducts(res.data.results || []);
      if ((res.data.results || []).length === 0) 
        {
        setMessage("No products found for this filter.");
      }
    } 
    catch (err) 
    {
      console.error("FRONTEND FILTER PRODUCTS ERROR:", err);

      const backendMessage =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message;

      setMessage(backendMessage || "Error fetching filtered products.");
    }
  };

  return (
    <div className="container" style={{ marginTop: "30px" }}>
      <h2>Task 2.5 – Products by Units Sold & Season</h2>
      <p style={{ fontSize: "0.9rem" }}>
        Displays the <strong>first 10 records</strong> where{" "}
        <strong>Units Sold &gt; given value</strong> for the selected season.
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
          <label>Minimum Units Sold ( &gt; ): </label>
          <input
            type="number"
            name="minUnits"
            value={minUnits}
            onChange={(e) => setMinUnits(e.target.value)}
            required
          />
        </div>

        <button type="submit">Filter Products</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}

      {products.length > 0 && (
        <div style={{ marginTop: "15px" }}>
          <h3>Results (first {products.length} products)</h3>
          <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Product Category</th>
                <th>Product Name</th>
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
              {products.map((p) => (
                <tr key={p._id}>
                  <td>{p.productCategory}</td>
                  <td>{p.productName}</td>
                  <td>{p.unitsSold}</td>
                  <td>{p.returns}</td>
                  <td>{p.revenue}</td>
                  <td>{p.customerRating}</td>
                  <td>{p.stockLevel}</td>
                  <td>{p.season}</td>
                  <td>{p.trendScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default FilterProducts;
