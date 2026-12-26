const GiftSection = ({giftNote, onChange }) => (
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
);

export default GiftSection;
