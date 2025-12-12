import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import "./index.css";

import AddProductForm from "./components/AddProductForm";        // Task 2.1
import UpdateProductForm from "./components/UpdateProductForm";  // Task 2.2
import SeasonTotals from "./components/SeasonTotals";            // Task 2.3
import DeleteProductForm from "./components/DeleteProductForm";  // Task 2.4
import FilterProducts from "./components/FilterProducts";        // Task 2.5
import AvgRatingProducts from "./components/AvgRatingProducts";  // Task 2.6

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        Fashion Shop REST API – Frontend
      </h1>
      <nav className="nav">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/add">Add Product (2.1)</NavLink>
        <NavLink to="/update">Update Product (2.2)</NavLink>
        <NavLink to="/season-totals">Season Totals (2.3)</NavLink>
        <NavLink to="/delete">Delete Product (2.4)</NavLink>
        <NavLink to="/filter">Filter Products (2.5)</NavLink>
        <NavLink to="/avg-rating">Avg Rating Products (2.6)</NavLink>
      </nav>
      
      <Routes>
        <Route
          path="/"
          element={
            <p style={{ textAlign: "center" }}>
              Welcome! Choose a task from the menu above.
            </p>
          }
        />

        {/* Task 2.1 */}
        <Route path="/add" element={<AddProductForm />} />

        {/* Task 2.2 */}
        <Route path="/update" element={<UpdateProductForm />} />

        {/* Task 2.3 */}
        <Route path="/season-totals" element={<SeasonTotals />} />

        {/* Task 2.4 */}
        <Route path="/delete" element={<DeleteProductForm />} />

        {/* Task 2.5 */}
        <Route path="/filter" element={<FilterProducts />} />

        {/* Task 2.6 */}
        <Route path="/avg-rating" element={<AvgRatingProducts />} />
      </Routes>
    </div>
  );
}

export default App;
