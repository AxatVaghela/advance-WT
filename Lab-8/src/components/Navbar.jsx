import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/reviews">Reviews</NavLink>
      <NavLink to="/useref-form">UseRef Form</NavLink>
    </nav>
  )
}

export default Navbar
