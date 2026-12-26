import Button from '../../ui/Button.jsx';
import Row from '../../ui/Row.jsx';
import GiftSection from './GiftSection.jsx';

const POINTS = ['ул. Республики, 90', 'ул.  Немцова, 106', 'ул. Ленина, 1'];

const DeliveryOptions = ({ delivery, onChange }) => (
  <div className="flex flex-col gap-3 text-sm">
    <Row className="gap-1">
      <Button
        size="sm"
        variant={delivery.method === 'pickup' ? 'primary' : 'secondary'}
        type="button"
        onClick={() => onChange({ method: 'pickup' })}
      >
        Самовывоз
      </Button>
      <Button
        size="sm"
        variant={delivery.method === 'courier' ? 'primary' : 'secondary'}
        type="button"
        onClick={() => onChange({ method: 'courier' })}
      >
        Курьер
      </Button>
    </Row>

    {delivery.method === 'pickup' ? (
      <label className="flex flex-col gap-1">
        <span className="text-slate-500">Пункт выдачи</span>
        <select
          className="rounded-lg border border-slate-200 bg-white px-3 py-2"
          value={delivery.point}
          onChange={(event) => onChange({ point: event.target.value })}
        >
          {POINTS.map((point) => (
            <option key={point} value={point}>
              {point}
            </option>
          ))}
        </select>
      </label>
    ) : (
      <>
        <label className="flex flex-col gap-1">
          <span className="text-slate-500">Адрес доставки</span>
          <input
            className="rounded-lg border border-slate-200 px-3 py-2"
            value={delivery.address}
            placeholder="Укажите адрес доставки"
            onChange={(event) => onChange({ address: event.target.value })}
          />
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={delivery.giftWrap}
            onChange={(event) => onChange({ giftWrap: event.target.checked })}
          />
          <span>Подарочная упаковка (+100 ₽)</span>
        </label>
         {/* Ветвление: подпись на открытке появляется только для подарка */}
      {delivery.giftWrap && <GiftSection onChange={onChange} />}
      </>
    )}
  </div>
);

export default DeliveryOptions;
