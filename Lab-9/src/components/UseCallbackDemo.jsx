import { useState, useCallback, memo } from 'react'

let childRenderCount = 0

const Child = memo(function Child({ onClick }) {
  childRenderCount++
  return (
    <div style={{ padding: '16px', background: '#eef2ff', borderRadius: '8px', margin: '12px 0' }}>
      <p>Child Component</p>
      <button onClick={onClick}>Click from child</button>
      <p style={{ color: '#888', fontSize: '14px', marginTop: '8px' }}>
        Child render count: <strong>{childRenderCount}</strong>
      </p>
    </div>
  )
})

function UseCallbackDemo() {
  const [count, setCount] = useState(0)
  const [childMsg, setChildMsg] = useState('')

  const handleChildClick = useCallback(() => {
    setChildMsg('Button clicked at ' + new Date().toLocaleTimeString())
  }, [])

  return (
    <div>
      <h2>useCallback - Preventing Child Re-renders</h2>
      <p>Parent counter: <strong>{count}</strong></p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment Parent Counter
      </button>
      <p style={{ marginTop: '8px', color: '#888', fontSize: '14px' }}>
        Incrementing parent counter does NOT re-render the child because the callback reference is stable.
      </p>
      <Child onClick={handleChildClick} />
      {childMsg && <p>Child says: {childMsg}</p>}
    </div>
  )
}

export default UseCallbackDemo
