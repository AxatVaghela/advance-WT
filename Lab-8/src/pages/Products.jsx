const products = [
  { id: 1, name: 'Oak Dining Table', price: '$599', description: 'Solid oak table seats 6.' },
  { id: 2, name: 'Leather Sofa', price: '$1,299', description: 'Premium leather 3-seater sofa.' },
  { id: 3, name: 'Bookshelf', price: '$249', description: 'Walnut 5-tier bookshelf.' },
  { id: 4, name: 'Office Chair', price: '$349', description: 'Ergonomic mesh office chair.' },
]

function Products() {
  return (
    <div>
      <h1>Our Products</h1>
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p><strong>{p.price}</strong></p>
        </div>
      ))}
    </div>
  )
}

export default Products
