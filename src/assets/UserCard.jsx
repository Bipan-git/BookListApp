import React, { useState } from "react";

export default function UserCard({ name, email, role }) {
  const [likes, setLikes] = useState(0);

  const handleLikes = () => {
    setLikes(likes + 1);
  };
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 10,
        padding: 12,
        margin: 10,
        width: 250,
      }}
    >
      <h3>{name}</h3>
      <p>{email}</p>
      <p>{role}</p>

      <div style={{ marginTop: 10 }}>
        <button
          onClick={handleLikes}
          style={{
            background: "#007bff",
            color: "white",
            border: "none",
            borderRafius: 5,
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          👍 Like
        </button>
        <p style={{ marginTop: 5, fontWeight: "bold" }}>Likes: {likes}</p>
      </div>
    </div>
  );
}
