const checkoutSteps = [
  { title: 'Shipping', status: 'Completed' },
  { title: 'Billing', status: 'Completed' },
  { title: 'Review', status: 'Current' },
  { title: 'Confirmation', status: 'Pending' }
];

function CheckoutPage() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Checkout</p>
          <h2>Finalize payment and delivery details</h2>
        </div>
        <p>Demo checkout flow with realistic milestones and validation checkpoints.</p>
      </div>

      <div className="card-grid">
        <article className="content-card">
          <h3>Progress</h3>
          <ul className="summary-list">
            {checkoutSteps.map((step) => (
              <li key={step.title}>
                <span>{step.title}</span>
                <strong>{step.status}</strong>
              </li>
            ))}
          </ul>
        </article>

        <article className="content-card">
          <h3>Payment summary</h3>
          <p>
            Orders are processed through the payment service with fraud screening, tax
            calculation, and shipment reservation before confirmation.
          </p>
        </article>
      </div>
    </section>
  );
}

export default CheckoutPage;

// Made with Bob
