import { Moon, Sun } from "lucide-react";

function ThemeToggle({ dark, onToggle, collapsed }) {
  return (
    <nav>
      <button onClick={onToggle}>
        {dark ? <Moon size={18} /> : <Sun size={18} />}
        {!collapsed && "Theme"}
      </button>
    </nav>
  );
}

export default ThemeToggle;
