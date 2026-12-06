import { Search } from "lucide-react";

function GlobalSearch({ value, onChange }) {
  return (
    <div className="global-search">
      <Search size={16} />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search anything..."
      />

      <kbd>⌘ K</kbd>
    </div>
  );
}

export default GlobalSearch;
