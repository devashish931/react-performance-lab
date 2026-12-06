import { Search } from "lucide-react";
import "../styles/search-input.css";

export default function SearchInput({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="searchbox">
      <Search size={16} />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}
