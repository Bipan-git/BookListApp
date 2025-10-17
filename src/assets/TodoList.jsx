import React, { useState } from "react";

export default function TodoList() {
  const [todos, setToDos] = useState(["Learn React", "Practifce props"]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setToDos([...todos, newTodo]);
    setNewTodo("");
  };

  return (
    <div
      style={{
        padding: 20,
        border: "1px solid #ddd",
        borderRadius: 10,
        backgroundColor: "#fff",
        color: "#150909ff",
        width: 300,
        marginTop: 20,
      }}
    >
      <h2 style={{ marginBottom: 10, color: "blue" }}>Todo List</h2>

      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 10,
          color: "#120202ff",
        }}
      >
        <input
          type="text"
          placeholder="Add new task"
          color="#050000ff"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          style={{
            flex: 1,
            padding: 8,
            fontSize: 16,
            borderRadius: 5,
            color: "#0e0000ff",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: "8px 12px",
            fontSize: 16,
            backgroundColor: "#4CAF50",
            color: "#120e0eff",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>
      <ul style={{ paddingLeft: 20 }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ marginBottom: 5, color: "#0f0202ff" }}>
            {todo}
          </li>
        ))}
      </ul>
    </div>
  );
}
