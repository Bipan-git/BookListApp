import React, { useState,  useEffect  } from 'react'

export default function EffectDemo()  {
  const [count, setCount]= useState(0)
  
  useEffect(() => {
    console.log(`count changed  to:$
      {count}`)
  }, [count]) 

  return (
    <div>
      <h2>useEffect Demo</h2>
      <p>Count:  {count}</p>
      <button onClick={() => setCount(count +  1)}>Increase</button>
    </div>
  ) 
}