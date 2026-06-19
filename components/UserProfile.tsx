const userProfile = {
  fullName: 'Mariana Torres',
  email: 'mariana.torres@techstore.demo',
  membership: 'TechStore Plus',
  preferredPayment: 'Visa ending in 4242',
  savedAddresses: 2,
  recentOrders: 6
};

function UserProfile() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Profile</p>
          <h2>Customer account overview</h2>
        </div>
        <p>Manage personal details, saved payment methods, and order history.</p>
      </div>

      <div className="card-grid">
        <article className="content-card">
          <h3>{userProfile.fullName}</h3>
          <p>{userProfile.email}</p>
          <ul className="summary-list">
            <li>
              <span>Membership</span>
              <strong>{userProfile.membership}</strong>
            </li>
            <li>
              <span>Preferred payment</span>
              <strong>{userProfile.preferredPayment}</strong>
            </li>
            <li>
              <span>Saved addresses</span>
              <strong>{userProfile.savedAddresses}</strong>
            </li>
            <li>
              <span>Recent orders</span>
              <strong>{userProfile.recentOrders}</strong>
            </li>
          </ul>
        </article>

        <article className="content-card">
          <h3>Support preferences</h3>
          <p>
            Priority chat support is enabled for Plus members. Warranty claims can be initiated
            directly from the order history section.
          </p>
        </article>
      </div>
    </section>
  );
}

export default UserProfile;

// Made with Bob
