import { ChevronDown } from "lucide-react";

function WorkspaceSwitcher({ collapsed }) {
  return (
    <div className="workspace">
      <div className="avatar">NS</div>

      {!collapsed && (
        <div>
          <b>Northstar Store</b>
          <small>Pro plan</small>
        </div>
      )}

      <ChevronDown size={15} />
    </div>
  );
}

export default WorkspaceSwitcher;
