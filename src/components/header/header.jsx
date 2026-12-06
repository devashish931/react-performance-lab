import { Menu } from "lucide-react";

import GlobalSearch from "./globalSearch";
import NotificationButton from "./notificationButton";
import Breadcrumb from "./breadcrumb";
import "../../styles/header.css";

function Header({ pageTitle, onMenuClick, search, onSearchChange, onNotificationClick }) {
  return (
    <header>
      <button className="iconbtn" onClick={onMenuClick}>
        <Menu size={18} />
      </button>

      <Breadcrumb title={pageTitle} />

      <div className="header-actions">
        <GlobalSearch value={search} onChange={onSearchChange} />

        <NotificationButton onClick={onNotificationClick} />

        <div className="avatar">DT</div>
      </div>
    </header>
  );
}

export default Header;
