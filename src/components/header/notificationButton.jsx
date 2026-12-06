import { Bell } from "lucide-react";

function NotificationButton({ onClick }) {
  return (
    <button className="iconbtn" onClick={onClick} aria-label="Notifications">
      <Bell size={18} />
      <i />
    </button>
  );
}

export default NotificationButton;
