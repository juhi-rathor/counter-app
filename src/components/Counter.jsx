import React from 'react'
import { useState } from 'react'

function Counter() {
  const[count, setCount] = useState(0);
  const handleIncrement = () => {
    setCount(count + 1);
  }
  const handleDecrement = () => {
    setCount(count - 1);
  }
  return (
    <div className = 'flexbox d-flex flex-column justify-content-center border border-success'>
          <h1 className='fs-3 text-center'>Counter App</h1>
          <p className='fs-2 text-center'>{count}</p>
          <div className='button-container'>
            <button className='bg-success text-center fw-semibold' type="button" onClick={handleIncrement}>Increment</button>
            <button className='bg-danger text-center fw-semibold' type="button" onClick={handleDecrement}>Decrement</button>
          </div>
    </div>
  )
} 

export default Counter
