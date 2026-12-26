import { useState } from 'react';
import Button from '../../ui/Button.jsx';
import Card from '../../ui/Card.jsx';

import BookCard from './BookCard.jsx';
import DeliveryOptions from './DeliveryOptions.jsx';

const PICKUP_POINTS = ['ул. Республики, 7', 'ул. Пермякова, 1', 'ул. 50 лет Октября, 45'];

const HARD_SURCHARGE = 200;
const GIFT_WRAP_PRICE = 100;

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const initialOrder = () => ({
  books: initialBooks.map((book) => ({ ...book })),
  delivery: { method: 'pickup', point: PICKUP_POINTS[0], address: '', giftWrap: false },
  isGift: false,
  giftNote: '',
});

const bookSum = (book) =>
  book.qty *
  (book.price + (book.type === 'paper' && book.cover === 'hard' ? HARD_SURCHARGE : 0));

const booksCount = (books) => books.reduce((sum, book) => sum + book.qty, 0);

const booksTotal = (books) => books.reduce((sum, book) => sum + bookSum(book), 0);

const countOptions = (books) => books.filter((book) => book.qty > 0).length;

const wrapPrice = (delivery) =>
  delivery.method === 'courier' && delivery.giftWrap ? GIFT_WRAP_PRICE : 0;

const orderTotal = (order) => booksTotal(order.books) + wrapPrice(order.delivery);

const Summary = ({ order, onSubmit, onReset }) => {
  const qty = booksCount(order.books);
  const total = orderTotal(order);

  return (
    <section className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm">
        Товаров: <b>{qty}</b>· Итого: <b>{total} ₽</b>
      </p>
      <div className="ml-auto flex gap-2">
        <Button disabled={qty === 0} onClick={onSubmit}>
          Отправить заказ
        </Button>
        <Button variant="secondary" onClick={onReset}>
          Сбросить всё
        </Button>
      </div>
    </section>
  );
};

const BookOrder = () => {
  const [order, setOrder] = useState(initialOrder);
  const [sent, setSent] = useState(false);

  const patchBook = (id, patch) =>
  setOrder((prev) => ({
    ...prev,
    books: prev.books.map((book) =>
      book.id === id ? { ...book, ...patch } : book
    ),
  }));

  const patchDelivery = (patch) =>
  setOrder((prev) => ({
    ...prev,
    delivery: { ...prev.delivery, ...patch },
  }));

  const updateOrder = () => {
    setOrder(initialOrder());
    setSent(false);
  };

  const buildPayload = () => ({
    books: order.books
      .filter((book) => book.qty > 0)
      .map((book) => ({
        title: book.title,
        qty: book.qty,
        type: book.type,
        ...(book.type === 'paper' ? { cover: book.cover } : {}),
      })),
    delivery:
      order.delivery.method === 'courier'
        ? { method: 'courier', address: order.delivery.address, giftWrap: order.delivery.giftWrap, giftNote: order.delivery.giftNote }
        : { method: 'pickup', point: order.delivery.point },
    ...(order.isGift ? { gift: { note: order.giftNote } } : {}),
    total: orderTotal(order),
  });

  return (
    <Card>
        <ul className="flex flex-col gap-3">
          {order.books.map((book, index) => (
            <BookCard
              key={book.id}
              book={book}
              initial={initialBooks[index]}
              onChange={(patch) => patchBook(book.id, patch)}
            />
          ))}
        </ul>

        <section className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Способ получения
          </h3>
          <DeliveryOptions delivery={order.delivery} onChange={patchDelivery} />
        </section>

        <Summary
          order={order}
          onSubmit={() => setSent(true)}
          onReset={updateOrder}
        />

        {sent && (
          <pre className="mt-4 overflow-auto rounded-xl bg-slate-900 p-4 font-[monospace] text-xs leading-5 text-white">
            {JSON.stringify(buildPayload(), null, 2)}
          </pre>
        )}
    </Card>
  );
};

export default BookOrder;
