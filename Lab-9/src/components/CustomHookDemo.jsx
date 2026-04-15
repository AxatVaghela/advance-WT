function useDefault(value, defaultValue) {
  return value == null ? defaultValue : value
}

const products = [
  { name: 'Laptop', price: 999, description: 'High performance laptop' },
  { name: 'Keyboard', price: null, description: 'Mechanical keyboard' },
  { name: 'Mouse', price: 49, description: null },
  { name: 'Monitor', price: undefined, description: undefined },
]

function ProductCard({ product }) {
  const price = useDefault(product.price, 'Price not available')
  const description = useDefault(product.description, 'No description provided')

  return (
    <div style={{
      border: '2px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      margin: '8px 0',
      background: '#fafafa',
    }}>
      <h3 style={{ margin: '0 0 8px' }}>{product.name}</h3>
      <p><strong>Price:</strong> {typeof price === 'number' ? `$${price}` : price}</p>
      <p><strong>Description:</strong> {description}</p>
    </div>
  )
}

function CustomHookDemo() {
  return (
    <div>
      <h2>Custom Hook - useDefault</h2>
      <p style={{ marginBottom: '12px', color: '#888', fontSize: '14px' }}>
        <code style={{ background: '#eee', padding: '2px 6px', borderRadius: '4px' }}>useDefault(value, defaultValue)</code> returns the value if it is not null/undefined, otherwise returns the default.
      </p>
      {products.map((p, i) => (
        <ProductCard key={i} product={p} />
      ))}
    </div>
  )
}

export default CustomHookDemo
