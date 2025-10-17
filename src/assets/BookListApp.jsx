import React, { useState } from "react";
import BookForm from "./BookForm";
import BookList from "./BookList";

export default function BookListApp() {
  const [books, setBooks] = useState([
    { id: 1, title: "React Basics", author: "John Doe", year: 2022 },
    { id: 2, title: "JavaScript Guide", author: "Jane Smith", year: 2021 },
    { id: 3, title: "Web Development", author: "Mike Johnson", year: 2023 },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    year: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const addBook = () => {
    if (
      !formData.title.trim() ||
      !formData.author.trim() ||
      !formData.year.trim()
    ) {
      alert("Please fill in all fields");
      return;
    }

    const newBook = {
      id: Date.now(),
      title: formData.title,
      author: formData.author,
      year: parseInt(formData.year),
    };

    setBooks([...books, newBook]);
    setFormData({ title: "", author: "", year: "" });
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <div
      style={{
        padding: 30,
        fontFamily: "Arial",
        maxWidth: 900,
        margin: "0 auto",
      }}
    >
      <h1 style={{ color: "#333", textAlign: "center" }}>📚 Book List App</h1>

      <BookForm
        formData={formData}
        onInputChange={handleInputChange}
        onAddBook={addBook}
      />

      <BookList books={books} onDeleteBook={deleteBook} />
    </div>
  );
}
