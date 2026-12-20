export default function Greeting(props) {
  return props.hasChanged
    ? <p className="greeting-text">Привет, у тебя поменялось имя, теперь ты {props.name}!</p>
    : <p className="greeting-text">Привет, {props.name}!</p>;
}