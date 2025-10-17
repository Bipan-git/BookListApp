import React from "react";

export default function UserList() {
  const user = ["Bipan", "Ram", "Sita", "Hari"];

  return (
    <div>
      <h2>user List</h2>
      <ul>
        {user.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
}
