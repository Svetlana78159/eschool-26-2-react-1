import { useEffect, useState } from 'react';
import QuoteCard from './QuoteCard.jsx';
import CategorySelect from './CategorySelect.jsx';

export default function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    const url = category
      ? `/api/randomquotes?categories=${category}`
      : requestId === 0
        ? '/api/quoteoftheday'
        : '/api/randomquotes';

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Ошибка запроса: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setQuote(data[0]);
        setStatus('done');
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setStatus('error');
      });

    return () => controller.abort();
  }, [category, requestId]);

  const getRandomQuote = () => {
    setCategory('');
    setRequestId((id) => id + 1);
  };

  const retry = () => setRequestId((id) => id + 1);

  return (
    <section className="block">
      <h2>Цитаты</h2>
      <CategorySelect value={category} onChange={setCategory} />
      <div className="row">
        <button className="button" onClick={getRandomQuote}>
          Получить случайную цитату
        </button>
      </div>

      {status === 'loading' && <p className="muted">Загрузка...</p>}
      {status === 'error' && (
        <div>
          <p className="error">Не удалось загрузить цитату</p>
          <button className="button" onClick={retry}>
            Повторить
          </button>
        </div>
      )}
      {status === 'done' && <QuoteCard quote={quote} />}
    </section>
  );
}
