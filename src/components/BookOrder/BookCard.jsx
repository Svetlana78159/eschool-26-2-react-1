import { useState } from 'react';

function Counter({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <button
        className="button button-qty"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={value === 0}
      >
        −
      </button>
      <span className="w-6 text-center tabular-nums">{value}</span>
      <button 
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}

const Radio = ({ name, checked, onChange, children }) => (
  <label className="flex items-center gap-2 text-sm/normal">
    <input type="radio" name={name} checked={checked} onChange={onChange} />
    {children}
  </label>
);


export default function BookCard({ book, onChange }) {
  const isPaper = book.type === 'paper';
  const format = (value) => `${value.toLocaleString('ru-RU')} ₽`;

  return (
    <section className="book-card">
      <h3>{book.title}</h3>
      <p className="book-author">{book.author}</p>
      <p className="book-price">{format(book.price)}</p>

      <Counter
        value={book.qty}
        onChange={(newQty) => onChange({ qty: newQty })}
      />

      <div className="mt-2 flex gap-4">
        <Radio name={`type-${book.id}`} checked={isPaper} onChange={() => onChange({ type: 'paper' })}>
          Бумажная
        </Radio>
        <Radio name={`type-${book.id}`} checked={!isPaper} onChange={() => onChange({ type: 'ebook' })}>
          Электронная
        </Radio>
      </div>

      {/* Обложка есть только у бумажной книги */}
      {isPaper && (
        <div className="mt-2 flex gap-4">
          <Radio
            name={`cover-${book.id}`}
            checked={book.cover === 'soft'}
            onChange={() => onChange({ cover: 'soft' })}
          >
            Мягкая (+0 ₽)
          </Radio>
          <Radio
            name={`cover-${book.id}`}
            checked={book.cover === 'hard'}
            onChange={() => onChange({ cover: 'hard' })}
          >
            Твёрдая (+{format(200)})
          </Radio>
        </div>
      )}
    </section>
  );
}
