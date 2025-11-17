import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Portfolio from "./components/portfolio";
import Reviews from "./components/Reviews";
import "./App.css";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Portfolio</Link>
        <Link to="/reviews">Reviews</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/reviews" element={<Reviews />} />
      </Routes>
    </Router>
  );
}

export default App;
