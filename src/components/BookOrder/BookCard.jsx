import Button from '../../ui/Button.jsx';
import Row from '../../ui/Row.jsx';

const BookCard = ({ book, onChange }) => (
  <li className="bc">
    <Row className="bc-r">
      <div className="bc-r-c">
        <h3 className="bc-title">{book.title}</h3>
        <span className="bc-author">{book.author}</span>
      </div>
      <span className="font-medium">{book.price} ₽</span>
    </Row>
    <Row className="gap-3" wrap>
      <Row className="items-center gap-1">
        <Button
          size="sm"
          variant="secondary"
          type="button"
          disabled={book.qty === 0}
          onClick={() => onChange({ qty: book.qty - 1 })}
        >
          −
        </Button>
        <span className="w-6 text-center font-medium">{book.qty}</span>
        <Button
          size="sm"
          variant="secondary"
          type="button"
          onClick={() => onChange({ qty: book.qty + 1 })}
        >
          +
        </Button>
      </Row>

      <Row className="gap-1">
        <Button
          size="sm"
          variant={book.type === 'paper' ? 'primary' : 'secondary'}
          type="button"
          onClick={() => onChange({ type: 'paper' })}
        >
          Бумажная
        </Button>
        <Button
          size="sm"
          variant={book.type === 'ebook' ? 'primary' : 'secondary'}
          type="button"
          onClick={() => onChange({ type: 'ebook' })}
        >
          Электронная
        </Button>
      </Row>

      {book.type === 'paper' && (
        <div className="flex gap-4 items-center">
          <label>
            <input
               type="radio"
               name={`cover-${book.id}`}
               checked={book.cover === 'soft'}
              onChange={() => onChange({ cover: 'soft' })}
            />
      Мягкая
    </label>
    <label>
      <input
        type="radio"
        name={`cover-${book.id}`}
        checked={book.cover === 'hard'}
        onChange={() => onChange({ cover: 'hard' })}
      />
      Твёрдая (+200 ₽)
    </label>
  </div>
)}
    </Row>
  </li>
);

export default BookCard;
