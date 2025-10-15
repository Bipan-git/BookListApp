import React, { useState } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isEmailValid = email.includes("@");
  const isFormValid = name && email && message && isEmailValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        style={{
          border: "1px solid #ddd",
          padding: 20,
          borderRadius: 10,
          width: 300,
          textAlign: "center",
        }}
      >
        <h3>Thank you, {name}!</h3>
        <p>We've received your feedback</p>
        <button onClick={() => setSubmitted(false)}> Submit Again </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        border: "1px solid #181717ff",
        borderRadius: 10,
        padding: 20,
        width: 300,
      }}
    >
      <h2>FeedBack Form </h2>
      <input
        type="text"
        placeholder="your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ color: "black", fontSize: 16 }}
      />
      <div>
        <input
          type="text"
          placeholder="yourname@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ color: "black", fontSize: 16 }}
        />
        {email && !isEmailValid && (
          <p style={{ color: "red", margin: "5px 0 0 0 ", fontSize: 14 }}>
            {" "}
            Email must include "@"
          </p>
        )}
      </div>
      <textarea
        name=""
        id=""
        placeholder="About yourself"
        rows="6"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ color: "black", fontSize: 16 }}
      ></textarea>
      <button
        type="submit"
        disabled={!isFormValid}
        style={{
          color: isFormValid ? "black" : "#d4c5c5ff",
          backgroundColor: isFormValid ? "#4CAF50" : "#CCC",
          cursor: isFormValid ? "pointer" : "not-allowed",
          padding: 10,
          fontSize: 16,
          border: "none",
          borderRadius: 5,
        }}
      >
        Send
      </button>
    </form>
  );
}
