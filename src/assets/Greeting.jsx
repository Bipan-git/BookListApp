import React from 'react'

export default function Greeting({ name, age }){
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: 8,
      padding: 10,
      marginBottom: 10
    }}>
    <h3>Hello, {name} </h3>
    <p>You are {age} years old.</p>
    </div>
  )
  }
