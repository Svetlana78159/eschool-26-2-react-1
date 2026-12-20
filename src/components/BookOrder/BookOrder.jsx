import { useState } from 'react';
import Button from '../../ui/Button.jsx';
import Card from '../../ui/Card.jsx';
import Row from '../../ui/Row.jsx';

import BookCard from './BookCard.jsx';
import DeliveryOptions from './DeliveryOptions.jsx';
import GiftSection from './GiftSection.jsx';
import OrderSummary from './OrderSummary.jsx';

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const initialDelivery = { method: 'pickup', point: 'ул. Республики, 7', address: '', giftWrap: false };

const HARD_SURCHARGE = 200;
const GIFT_WRAP_PRICE = 100;

const BookOrder = () => {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);

  const patchBook = (id, patch) => {
    setBooks((prev) => prev.map((book) => (book.id === id ? { ...book, ...patch } : book)));
    setSent(false);
  };

  const patchDelivery = (patch) => {
    setDelivery((prev) => ({ ...prev, ...patch }));
    setSent(false);
  };

  const patchGift = (patch) => {
    if ('isGift' in patch) setIsGift(patch.isGift);
    if ('giftNote' in patch) setGiftNote(patch.giftNote);
    setSent(false);
  };

  const handleReset = () => {
    setBooks(initialBooks.map((book) => ({ ...book })));
    setDelivery(initialDelivery);
    setIsGift(false);
    setGiftNote('');
    setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  const booksCount = books.reduce((sum, book) => sum + book.qty, 0);
  const total =
    books.reduce((sum, book) => {
      if (book.qty === 0) return sum;
      const surcharge = book.type === 'paper' && book.cover === 'hard' ? HARD_SURCHARGE : 0;
      return sum + book.qty * (book.price + surcharge);
    }, 0) + (delivery.method === 'courier' && delivery.giftWrap ? GIFT_WRAP_PRICE : 0);

  const order = {
    books: books
      .filter((book) => book.qty > 0)
      .map((book) => ({
        title: book.title,
        qty: book.qty,
        type: book.type,
        ...(book.type === 'paper' ? { cover: book.cover } : {}),
      })),
    delivery:
      delivery.method === 'courier'
        ? { method: 'courier', address: delivery.address, giftWrap: delivery.giftWrap }
        : { method: 'pickup', point: delivery.point },
    ...(isGift ? { gift: { note: giftNote } } : {}),
    total,
  };

  return (
    <Card>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <ul className="flex flex-col gap-2">
          {books.map((book) => (
            <BookCard key={book.id} book={book} onChange={(patch) => patchBook(book.id, patch)} />
          ))}
        </ul>

        <section className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Способ получения
          </h3>
          <DeliveryOptions delivery={delivery} onChange={patchDelivery} />
        </section>

        <GiftSection isGift={isGift} giftNote={giftNote} onChange={patchGift} />

        <OrderSummary booksCount={booksCount} total={total} />

        <Row className="justify-between">
          <Button size="sm" variant="secondary" type="button" onClick={handleReset}>
            Сбросить
          </Button>
          <Button size="sm" variant="primary" type="submit" disabled={booksCount === 0}>
            Оформить заказ
          </Button>
        </Row>
      </form>

      {sent && (
        <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs">
          {JSON.stringify(order, null, 2)}
        </pre>
      )}
    </Card>
  );
};

export default BookOrder;
