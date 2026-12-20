export default function Card(props) {
  return (
    <div
      className="card"
      style={{ backgroundColor: props.backgroundColor }}
    >
      <h3>{props.title}</h3>
      {props.description && <p>{props.description}</p>}
      {props.children}
    </div>
  );
}