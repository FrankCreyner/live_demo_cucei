const featuredCategories = [
  {
    title: 'Performance Laptops',
    description: 'Portable workstations and gaming-ready notebooks with premium displays.',
    highlight: 'Up to 18% off selected RTX models'
  },
  {
    title: 'Smart Home',
    description: 'Connected speakers, cameras, and automation hubs for modern homes.',
    highlight: 'Bundle savings on starter kits'
  },
  {
    title: 'Creator Gear',
    description: '4K monitors, microphones, and accessories for streaming and editing.',
    highlight: 'Free shipping over $199'
  }
];

const featuredMetrics = [
  { label: 'Products available', value: '240+' },
  { label: 'Average delivery', value: '2.4 days' },
  { label: 'Customer rating', value: '4.8/5' }
];

function HomePage() {
  return (
    <section className="page-section">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Spring Launch Collection</p>
          <h2>Upgrade your setup with curated technology bundles</h2>
          <p>
            TechStore combines premium devices, transparent pricing, and fast support for
            professionals, students, and enthusiasts.
          </p>
        </div>

        <div className="metrics-grid">
          {featuredMetrics.map((metric) => (
            <article key={metric.label} className="metric-card">
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="card-grid">
        {featuredCategories.map((category) => (
          <article key={category.title} className="content-card">
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            <small>{category.highlight}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HomePage;

// Made with Bob
