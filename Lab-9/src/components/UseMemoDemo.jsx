import { useState, useMemo } from 'react'

function factorial(n) {
  console.log('Computing factorial...')
  if (n <= 0) return 1
  let result = 1
  for (let i = 1; i <= n; i++) result *= i
  return result
}

function UseMemoDemo() {
  const [number, setNumber] = useState(5)
  const [counter, setCounter] = useState(0)

  const result = useMemo(() => factorial(number), [number])

  return (
    <div>
      <h2>useMemo - Factorial Calculator</h2>
      <div style={{ marginBottom: '16px' }}>
        <label>Enter a number: </label>
        <input
          type="number"
          value={number}
          min={0}
          max={20}
          onChange={e => setNumber(parseInt(e.target.value) || 0)}
        />
      </div>
      <p style={{ fontSize: '24px', margin: '12px 0' }}>
        {number}! = <strong>{result}</strong>
      </p>
      <hr style={{ margin: '16px 0' }} />
      <p>Unrelated counter: <strong>{counter}</strong></p>
      <button onClick={() => setCounter(c => c + 1)}>
        Increment Counter
      </button>
      <p style={{ marginTop: '12px', color: '#888', fontSize: '14px' }}>
        Clicking the counter does NOT recompute the factorial (check console).
      </p>
    </div>
  )
}

export default UseMemoDemo
