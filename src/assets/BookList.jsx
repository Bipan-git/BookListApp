import React from "react";

export default function BookList({ books, onDeleteBook }) {
  return (
    <div>
      <h2 style={{ color: "#333" }}>Books ({books.length})</h2>
      {books.length === 0 ? (
        <p style={{ color: "#999", textAlign: "center", fontSize: 16 }}>
          No books added yet. Add your first book!
        </p>
      ) : (
        <div style={{ display: "grid", gap: 15 }}>
          {books.map((book) => (
            <div
              key={book.id}
              style={{
                backgroundColor: "#fff",
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: 20,
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
                  {book.title}
                </h3>
                <p style={{ margin: "5px 0", color: "#666" }}>
                  <strong>Author:</strong> {book.author}
                </p>
                <p style={{ margin: "5px 0", color: "#666" }}>
                  <strong>Year:</strong> {book.year}
                </p>
              </div>
              <button
                onClick={() => onDeleteBook(book.id)}
                style={{
                  padding: "10px 20px",
                  fontSize: 14,
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
