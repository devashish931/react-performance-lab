import SidebarNavItem from "./sidebarNavItem";

function SidebarNavigation({ items, collapsed, label }) {
  return (
    <>
      <div className="navlabel">{!collapsed && label}</div>

      <nav>
        {items.map((item) => (
          <SidebarNavItem key={item.path} item={item} collapsed={collapsed} />
        ))}
      </nav>
    </>
  );
}

export default SidebarNavigation;
