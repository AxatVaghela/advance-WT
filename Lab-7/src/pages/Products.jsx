import ProductCard from '../components/ProductCard'

const products = [
  { id: 1, name: 'Modern Sofa', price: 899, color: 'Gray', manufacturer: 'IKEA', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', offerTimer: 60 },
  { id: 2, name: 'Wooden Chair', price: 249, color: 'Brown', manufacturer: 'West Elm', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400' },
  { id: 3, name: 'Coffee Table', price: 349, color: 'Walnut', manufacturer: 'Crate & Barrel', image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400', offerTimer: 45 },
  { id: 4, name: 'Bookshelf', price: 499, color: 'White', manufacturer: 'IKEA', image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400' },
]

function Products({ addToCart }) {
  return (
    <div>
      <h1>Our Products</h1>
      <br />
      <div className="product-grid">
        {products.map(p => (
          <ProductCard 
            key={p.id} 
            image={p.image} 
            name={p.name} 
            price={p.price} 
            color={p.color} 
            manufacturer={p.manufacturer} 
            offerTimer={p.offerTimer}
            onAddToCart={() => addToCart(p)}
          />
        ))}
      </div>
    </div>
  )
}

export default Products
