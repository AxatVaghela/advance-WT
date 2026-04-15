import { useReducer } from 'react'

const initialState = { count: 0 }

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'reset':
      return initialState
    default:
      return state
  }
}

function UseReducerDemo() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div>
      <h2>useReducer - Counter</h2>
      <p style={{ fontSize: '48px', margin: '20px 0' }}>{state.count}</p>
      <div>
        <button onClick={() => dispatch({ type: 'decrement' })}>- Decrement</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
        <button onClick={() => dispatch({ type: 'increment' })}>+ Increment</button>
      </div>
    </div>
  )
}

export default UseReducerDemo
