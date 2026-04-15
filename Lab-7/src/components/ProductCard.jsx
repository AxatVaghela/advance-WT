import { useState, useEffect } from 'react'

function ProductCard({ image, name, price, color, manufacturer, offerTimer, onAddToCart }) {
  const [likes, setLikes] = useState(0)
  const [timeLeft, setTimeLeft] = useState(offerTimer || 0)

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000)
      return () => clearInterval(timer)
    }
  }, [timeLeft])

  const currentPrice = timeLeft > 0 ? (price * 0.95).toFixed(2) : price

  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>
        <strong>Price:</strong> ${currentPrice} 
        {timeLeft > 0 && <span style={{ color: 'red', marginLeft: '10px' }}> (5% OFF - {timeLeft}s)</span>}
      </p>
      <p><strong>Color:</strong> {color}</p>
      <p><strong>By:</strong> {manufacturer}</p>
      <div className="card-actions">
        <button className="like-btn" onClick={() => setLikes(likes + 1)}>
          &#x2764; Like {likes > 0 && `(${likes})`}
        </button>
        <button className="cart-btn" onClick={onAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
