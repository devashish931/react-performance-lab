import { navigation } from "../../data/navigation";
import Brand from "./brand";
import SidebarNavigation from "./sidebarNavigation";
import SidebarProfile from "./sidebarProfile";
import ThemeToggle from "./themeToggle";
import WorkspaceSwitcher from "./workspaceSwitcher";

function Sidebar({ collapsed, dark, onThemeToggle }) {
  return (
    <aside className={collapsed ? "sidebar collapsed" : "sidebar"}>
      <Brand collapsed={collapsed} />

      <WorkspaceSwitcher collapsed={collapsed} />

      <SidebarNavigation label="WORKSPACE" items={navigation} collapsed={collapsed} />

      <div className="navlabel">{!collapsed && "PREFERENCES"}</div>

      <ThemeToggle dark={dark} onToggle={onThemeToggle} collapsed={collapsed} />

      <SidebarProfile collapsed={collapsed} />
    </aside>
  );
}

export default Sidebar;
