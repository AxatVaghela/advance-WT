import { useState, useEffect } from 'react'

function Clock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    console.log('Clock mounted - interval started')
    return () => {
      clearInterval(id)
      console.log('Clock unmounted - interval cleared')
    }
  }, [])

  return (
    <div style={{ fontSize: '48px', fontFamily: 'monospace', margin: '20px 0' }}>
      {time.toLocaleTimeString()}
    </div>
  )
}

function UseEffectDemo() {
  const [showClock, setShowClock] = useState(true)

  return (
    <div>
      <h2>useEffect - Live Clock with Cleanup</h2>
      <button onClick={() => setShowClock(s => !s)}>
        {showClock ? 'Unmount Clock' : 'Mount Clock'}
      </button>
      {showClock ? <Clock /> : <p style={{ margin: '20px 0', color: '#888' }}>Clock is unmounted. Check console for cleanup log.</p>}
      <p style={{ color: '#888', fontSize: '14px' }}>
        The clock uses setInterval inside useEffect. Unmounting clears the interval via the cleanup function.
      </p>
    </div>
  )
}

export default UseEffectDemo
