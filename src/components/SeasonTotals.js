import React, { useState } from "react";
import api from "../api";

const SeasonTotals = () => {
  const [season, setSeason] = useState("");
  const [totals, setTotals] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setTotals(null);

    if (!season) {
      setMessage("Please select a season.");
      return;
    }

    try {
      const res = await api.get(`/seasonTotals/${season}`);
      setTotals(res.data.totals);
      setMessage("");
    } catch (err) {
      console.error("FRONTEND SEASON TOTALS ERROR:", err);

      const backendMessage =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message;

      setMessage(backendMessage || "Error fetching season totals.");
    }
  };

  return (
    <div className="container" style={{ marginTop: "30px" }}>
      <h2>Task 2.3 – Season Totals</h2>
      <p style={{ fontSize: "0.9rem" }}>
        Select a season to view the <strong>total Units Sold, Returns, and Revenue</strong>.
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

        <button type="submit">Get Totals</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}

      {totals && (
        <div style={{ marginTop: "15px" }}>
          <h3>Totals for {season}</h3>
          <ul>
            <li>
              <strong>Total Units Sold:</strong> {totals.totalUnitsSold}
            </li>
            <li>
              <strong>Total Returns:</strong> {totals.totalReturns}
            </li>
            <li>
              <strong>Total Revenue:</strong> {totals.totalRevenue}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SeasonTotals;
