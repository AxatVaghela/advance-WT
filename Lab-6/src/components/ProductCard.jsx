function ProductCard({ image, name, price, color, manufacturer }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p className="price">{price}</p>
      <p>Color: {color}</p>
      <p>Manufacturer: {manufacturer}</p>
    </div>
  )
}

ProductCard.defaultProps = {
  image: 'https://via.placeholder.com/150',
  name: 'Unknown Product',
  price: 'Price not available',
  color: 'N/A',
  manufacturer: 'Unknown',
}

export default ProductCard
