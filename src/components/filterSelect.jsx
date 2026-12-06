export default function FilterSelect({ value, onChange, options, placeholder }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={placeholder}>
      {options.map((option) => {
        const item = typeof option === "string" ? { label: option, value: option } : option;

        return (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        );
      })}
    </select>
  );
}
