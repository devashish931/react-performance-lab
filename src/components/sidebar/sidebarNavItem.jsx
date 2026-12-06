import { NavLink } from "react-router-dom";

function SidebarNavItem({ item, collapsed }) {
  const Icon = item.icon;

  return (
    <NavLink to={item.path} end={item.path === "/"} title={item.label}>
      <Icon size={18} />

      {!collapsed && (
        <>
          {item.label}
          {item.count && <span className="navcount">{item.count}</span>}
        </>
      )}
    </NavLink>
  );
}

export default SidebarNavItem;
