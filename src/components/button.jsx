import "../styles/button.css";

export default function Button({ children, secondary = false, onClick }) {
  return (
    <button className={secondary ? "btn secondary" : "btn"} onClick={onClick}>
      {children}
    </button>
  );
}
