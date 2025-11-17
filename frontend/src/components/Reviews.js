import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Reviews() {
  const [form, setForm] = useState({ name: "", email: "", rating: 0, comment: "" });
  const [reviews, setReviews] = useState([]);

  useEffect(() => { fetchReviews(); }, []);


// frontend and backend connection point 1
  const fetchReviews = async () => {
    const res = await fetch("http://localhost:5000/api/reviews");
    const data = await res.json();
    setReviews(data);
  };
// frontend and backend connection point 2 
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    alert("✅ Review submitted!");
    setForm({ name: "", email: "", rating: 0, comment: "" });
    fetchReviews();
  };

  const handleRating = (value) => setForm({ ...form, rating: value });

  return (
    <div className="reviews-wrapper">
      <h1> Leave a Review</h1>
      <form onSubmit={handleSubmit} className="review-form">
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <div className="stars">
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              className={num <= form.rating ? "star selected" : "star"}
              onClick={() => handleRating(num)}
            >
              ★
            </span>
          ))}
        </div>
        <textarea
          name="comment"
          placeholder="Your review..."
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          required
        />
        <button type="submit">Submit Review</button>
      </form>

      <h2> All Reviews</h2>
      <div className="reviews-list">
        {reviews.map((r) => (
          <div className="review-card" key={r.id}>
            <h4>{r.name}</h4>
            <div className="stars-display">
              {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
            </div>
            <p>{r.comment}</p>
            <small>{new Date(r.created_at).toLocaleString()}</small>
          </div>
        ))}
      </div>

      <div className="footer">
        <Link to="/">
          <button> Back to Portfolio</button>
        </Link>
      </div>
    </div>
  );
}

export default Reviews;
