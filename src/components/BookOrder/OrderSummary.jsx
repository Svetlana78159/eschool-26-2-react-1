import Row from '../../ui/Row.jsx';

const OrderSummary = ({ booksCount, total }) => (
  <Row className="ord-sm">
    <p>
      Книг выбрано: <strong>{booksCount}</strong>
    </p>
    <p>
      Итого: <strong>{total} ₽</strong>
    </p>
  </Row>
);

export default OrderSummary;
