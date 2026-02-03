const sections = [
  {
    title: "Inventory",
    description: "Track SKUs, quantities, and low-stock alerts.",
  },
  {
    title: "Orders & Payments",
    description: "Capture orders and mark dummy payments as paid.",
  },
  {
    title: "Shipping",
    description: "Schedule shipments and update delivery status.",
  },
];

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">Zentory</p>
        <h1>Inventory management with calm built in.</h1>
        <p className="subhead">
          A minimal boilerplate for inventory, orders, payments, and shipping.
        </p>
        <div className="actions">
          <button type="button">Add inventory item</button>
          <button className="ghost" type="button">
            View API docs
          </button>
        </div>
      </header>

      <section className="grid">
        {sections.map((section) => (
          <article key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <span>API: http://localhost:4000/api</span>
        <span>Database: MySQL (root/root)</span>
      </footer>
    </div>
  );
}
