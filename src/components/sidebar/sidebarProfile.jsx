import { MoreHorizontal } from "lucide-react";

function SidebarProfile({ collapsed }) {
  return (
    <div className="sidebar-bottom">
      <div className="avatar">DT</div>

      {!collapsed && (
        <div>
          <b>Dev Trehan</b>
          <small>Administrator</small>
        </div>
      )}

      <MoreHorizontal size={18} />
    </div>
  );
}

export default SidebarProfile;
