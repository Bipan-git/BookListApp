import React from "react";

export default function BookForm({ formData, onInputChange, onAddBook }) {
  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        padding: 20,
        borderRadius: 8,
        marginBottom: 30,
        border: "1px solid #ddd",
      }}
    >
      <h2 style={{ color: "#333" }}>Add New Book</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          onChange={onInputChange}
          style={{
            padding: 12,
            fontSize: 14,
            border: "1px solid #ccc",
            borderRadius: 5,
          }}
        />
        
        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={formData.author}
          onChange={onInputChange}
          style={{
            padding: 12,
            fontSize: 14,
            border: "1px solid #ccc",
            borderRadius: 5,
          }}
        />
        <input
          type="number"
          name="year"
          placeholder="Year Published"
          value={formData.year}
          onChange={onInputChange}
          style={{
            padding: 12,
            fontSize: 14,
            border: "1px solid #ccc",
            borderRadius: 5,
          }}
        />
        <button
          onClick={onAddBook}
          style={{
            padding: 12,
            fontSize: 16,
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Add Book
        </button>
      </div>
    </div>
  );
}
