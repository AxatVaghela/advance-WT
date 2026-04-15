import { Component } from 'react'

class ClassCounter extends Component {
  constructor(props) {
    super(props)
    this.state = { count: 0 }
  }

  increment = () => this.setState({ count: this.state.count + 1 })
  decrement = () => this.setState({ count: this.state.count - 1 })

  render() {
    return (
      <div className="counter-box">
        <h2>Class Counter</h2>
        <div className="count">{this.state.count}</div>
        <button onClick={this.decrement}>-</button>
        <button onClick={this.increment}>+</button>
      </div>
    )
  }
}

export default ClassCounter
