import { useRef, useState } from 'react';
import CardList from './CardList.jsx';
import { initialCards } from '../data.js';

export default function CardsControlled() {
  const [query, setQuery] = useState('');
  const controlledRef = useRef(null);

   const clear = () => {
    setValue('');
    controlledRef.current.value = null;
  };

  const q = query.trim().toLowerCase();
  const cards = q
    ? initialCards.filter(
        (card) =>
          card.title.toLowerCase().includes(q) ||
          card.description.toLowerCase().includes(q),
      )
    : initialCards;

  return (
    <section className="block">
      <h2>Карточки: контролируемый инпут</h2>
      <div className="row">
        <input
          className="input"
          value={query}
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
