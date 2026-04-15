import ClassCounter from '../components/ClassCounter'
import FunctionalCounter from '../components/FunctionalCounter'

function Counter() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Counter Demo</h1>
      <div className="counter-page">
        <ClassCounter />
        <FunctionalCounter />
      </div>
    </div>
  )
}

export default Counter
