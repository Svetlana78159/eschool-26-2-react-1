const CATEGORIES = ['time', 'life', 'love', 'humor', 'philosophy', 'courage', 'art'];

export default function CategorySelect({ value, onChange }) {
  return (
    <label className="stack">
      Категория:
      <select
        className="input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option>любая</option>
        {CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}
