export default function Card({ title, subtitle, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {subtitle && <p className="card-subtitle">{subtitle}</p>}
      <div>{children}</div>
    </div>
  );
}