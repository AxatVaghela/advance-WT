function Cart({ cartItems }) {
  return (
    <div>
      <h1>Shopping Cart</h1>
      <br />
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item" style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
              <div>
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
                <p>Color: {item.color}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Cart
