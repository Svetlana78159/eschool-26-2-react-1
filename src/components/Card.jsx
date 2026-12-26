export default function Card(cards) {
  return (
    <div
      className="card"
      style={{ backgroundColor: cards.backgroundColor }}
    >
      <h3>{cards.title}</h3>
      {cards.description && <p>{cards.description}</p>}
      {cards.children}
    </div>
  );
}