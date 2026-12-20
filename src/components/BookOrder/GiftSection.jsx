const GiftSection = ({ isGift, giftNote, onChange }) => (
  <div className="gif-sec">
    <label className="ch-box">
      <input
        type="checkbox"
        checked={isGift}
        onChange={(event) => onChange({ isGift: event.target.checked })}
      />
      <span>Это подарок</span>
    </label>

    {isGift && (
      <label className="flex flex-col gap-1">
        <p className="text-slate-500">Подпись на открытке</p>
        <textarea
          className="rounded-lg border border-slate-200 px-3 py-2"
          rows={2}
          value={giftNote}
          placeholder="С днём рождения!"
          onChange={(event) => onChange({ giftNote: event.target.value })}
        />
      </label>
    )}
  </div>
);

export default GiftSection;
