const products = [
  { id: 1, name: 'Modern Sofa', price: '$799', description: '3-seater fabric sofa in charcoal grey' },
  { id: 2, name: 'Oak Dining Table', price: '$549', description: 'Solid oak table seats 6' },
  { id: 3, name: 'Ergonomic Office Chair', price: '$349', description: 'Adjustable lumbar support, mesh back' },
  { id: 4, name: 'Bookshelf Unit', price: '$199', description: '5-tier walnut finish bookshelf' },
]

function Products() {
  return (
    <div>
      <h1>Our Products</h1>
      <p>Browse our furniture collection:</p>
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <h3>{p.name} — {p.price}</h3>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  )
}

export default Products
