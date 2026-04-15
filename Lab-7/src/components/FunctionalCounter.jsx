import { useState } from 'react'

function FunctionalCounter() {
  const [count, setCount] = useState(0)

  return (
    <div className="counter-box">
      <h2>Functional Counter</h2>
      <div className="count">{count}</div>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  )
}

export default FunctionalCounter
