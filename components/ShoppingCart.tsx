const cartItems = [
  { id: '1', name: 'Nebula X15 Pro Laptop', quantity: 1, unitPrice: 1899 },
  { id: '2', name: 'Pulse ANC Headphones', quantity: 2, unitPrice: 279 },
  { id: '3', name: 'MagDock Thunderbolt Hub', quantity: 1, unitPrice: 149 }
];

const subtotal = cartItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
const shipping = subtotal > 500 ? 0 : 24;
const taxes = subtotal * 0.16;
const total = subtotal + shipping + taxes;

function ShoppingCart() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Cart</p>
          <h2>Review selected items before checkout</h2>
        </div>
        <p>{cartItems.length} items currently reserved in the demo cart.</p>
      </div>

      <div className="card-grid">
        <div className="content-card">
          <h3>Items</h3>
          <ul className="summary-list">
            {cartItems.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <strong>${(item.quantity * item.unitPrice).toFixed(2)}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="content-card">
          <h3>Order summary</h3>
          <ul className="summary-list">
            <li>
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </li>
            <li>
              <span>Shipping</span>
              <strong>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</strong>
            </li>
            <li>
              <span>Taxes</span>
              <strong>${taxes.toFixed(2)}</strong>
            </li>
            <li>
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ShoppingCart;

// Made with Bob
