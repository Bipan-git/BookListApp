import React from "react";

export default function UserDetails(){
  const users = [
    {id: 1, name:"Bipan" , email: "bipan@example.com"},
    {id: 2,name:"Ram", email:"ram@example.com"},
    {id: 3,name:"Sita",email:"sita@example.com"},
  ];

  return (
    <div>
      <h2>user Details</h2>
      {users.map((user) => (
        <div key={user.id}
        style={{
          border:"1px solid #ddd",
          borderradius:10,
          padding:10,
          marginBottom:10,
          width: 250,
        }}
        >
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          </div>
      ))}
    </div>
  );
}
