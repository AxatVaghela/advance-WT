import ProductCard from '../components/ProductCard'

function Products() {
  return (
    <div>
      <h1>Our Products</h1>
      <div className="products-grid">
        <ProductCard
          image="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300"
          name="Modern Sofa"
          price="$899"
          color="Gray"
          manufacturer="IKEA"
        />
        <ProductCard
          image="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=300"
          name="Office Chair"
          price="$349"
          color="Black"
          manufacturer="Herman Miller"
        />
        <ProductCard
          image="https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=300"
          name="Wooden Desk"
          price="$599"
          color="Brown"
          manufacturer="Steelcase"
        />
        {/* This product uses default props for missing values */}
        <ProductCard
          name="Mystery Chair"
          price="$199"
        />
      </div>
    </div>
  )
}

export default Products
