// build a counter application with increment 
// and decrement button

import React, { useState } from 'react'


const Two = () => {
    const [count, setCount] = useState(0);
  return (
    <div>
        <h1>counter application</h1>
        <button onClick={()=>setCount(count+1)}>+</button>
        <span>{count}</span>
        <button onClick={()=>setCount(count-1)}>-</button>
    </div>
  )
}

export default Two


