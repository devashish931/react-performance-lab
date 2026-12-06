import { navigation } from "../../data/navigation";
import Brand from "./brand";
import SidebarNavigation from "./sidebarNavigation";
import SidebarProfile from "./sidebarProfile";
import ThemeToggle from "./themeToggle";
import WorkspaceSwitcher from "./workspaceSwitcher";
import "../../styles/sidebar.css";

function Sidebar({ collapsed, dark, onThemeToggle }) {
  return (
    <aside className={collapsed ? "sidebar collapsed" : "sidebar"}>
      <Brand collapsed={collapsed} />

      <WorkspaceSwitcher collapsed={collapsed} />

      <div className="navigation-area">
        <SidebarNavigation label="WORKSPACE" items={navigation} collapsed={collapsed} />
        <div className="navlabel">{!collapsed && "PREFERENCES"}</div>

        <ThemeToggle dark={dark} onToggle={onThemeToggle} collapsed={collapsed} />

        <SidebarProfile collapsed={collapsed} />
      </div>
    </aside>
  );
}

export default Sidebar;
