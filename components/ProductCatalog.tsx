const catalogProducts = [
  {
    sku: 'LTP-9001',
    name: 'Nebula X15 Pro Laptop',
    category: 'Laptops',
    price: 1899,
    stock: 14,
    badge: 'Best Seller'
  },
  {
    sku: 'MON-2204',
    name: 'VisionCurve 34 Monitor',
    category: 'Displays',
    price: 749,
    stock: 8,
    badge: '4K HDR'
  },
  {
    sku: 'AUD-1108',
    name: 'Pulse ANC Headphones',
    category: 'Audio',
    price: 279,
    stock: 31,
    badge: 'Noise Cancelling'
  },
  {
    sku: 'SMH-4402',
    name: 'HomeHub Mini',
    category: 'Smart Home',
    price: 129,
    stock: 52,
    badge: 'New'
  }
];

function ProductCatalog() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Catalog</p>
          <h2>Browse featured technology products</h2>
        </div>
        <p>Inventory and pricing shown below are synchronized with the demo seed dataset.</p>
      </div>

      <div className="table-card">
        <table className="product-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Badge</th>
            </tr>
          </thead>
          <tbody>
            {catalogProducts.map((product) => (
              <tr key={product.sku}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>{product.badge}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ProductCatalog;

// Made with Bob
