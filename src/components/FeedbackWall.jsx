import { useState } from "react";

function FeedbackWall() {
  const [feedbacks, setFeedbacks] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);

  const addFeedback = () => {
    if (!name.trim() || !text.trim() || rating === 0) return;

    const newFeedback = {
      id: Date.now(),
      name,
      email,
      message: text,
      rating,
    };

    setFeedbacks([newFeedback, ...feedbacks]);

    setName("");
    setEmail("");
    setText("");
    setRating(0);
  };

  return (
    <div className="feedback-page">

      <h1 className="feedback-title">💬 Feedback Wall</h1>

      {/* INPUTS */}
      <div className="feedback-box">

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* ⭐ STAR RATING */}
        <div className="stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={star <= rating ? "star active" : "star"}
              onClick={() => setRating(star)}
            >
              ⭐
            </span>
          ))}
        </div>

        <textarea
          placeholder="Write your feedback..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addFeedback}>
          🚀 Send Feedback
        </button>

      </div>

      {/* FEEDBACK LIST */}
      <div className="feedback-list">

        {feedbacks.map((item) => (
          <div className="feedback-card" key={item.id}>

            <div className="feedback-header">
              <strong>{item.name}</strong>
              <span className="rating">
                {"⭐".repeat(item.rating)}
              </span>
            </div>

            <p>{item.message}</p>

            <small>{item.email}</small>

          </div>
        ))}

      </div>

    </div>
  );
}

export default FeedbackWall;

