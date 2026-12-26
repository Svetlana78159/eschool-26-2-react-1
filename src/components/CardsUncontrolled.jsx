import { useRef, useState } from 'react';
import CardList from './CardList.jsx';
import { initialCards } from '../data.js';

export default function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const uncontrolledRef = useRef(null);

  const q = query.trim().toLowerCase();
  const cards = q
    ? initialCards.filter(
        (card) =>
          card.title.toLowerCase().includes(q) ||
          card.description.toLowerCase().includes(q),
      )
    : initialCards;

  const clear = () => {
    setQuery('');
    uncontrolledRef.current.value = '';
    uncontrolledRef.current.value = null;
  };

  return (
    <section className="block">
      <h2>Карточки: неконтролируемый инпут</h2>
      <div className="row">
        <input
          className="input"
          ref={uncontrolledRef}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Поиск по карточкам..."
        />
        <button className="button" onClick={clear}>
          Очистить
        </button>
      </div>
      <CardList cards={cards} />
    </section>
  );
}
