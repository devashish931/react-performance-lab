import { useState } from "react";
import usePageTitle from "../../hooks/usePageTitle";
import Sidebar from "../sidebar/sidebar";
import Header from "../header/header";
import "../../styles/app-layout.css";
import "../../styles/panel.css";

function AppLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [notice, setNotice] = useState(false);

  const pageTitle = usePageTitle();

  return (
    <div className={dark ? "app dark" : "app"}>
      <Sidebar collapsed={collapsed} dark={dark} onThemeToggle={() => setDark((prev) => !prev)} />

      <main className="main">
        <Header
          pageTitle={pageTitle}
          onMenuClick={() => setCollapsed((prev) => !prev)}
          search={globalSearch}
          onSearchChange={setGlobalSearch}
          onNotificationClick={() => setNotice((prev) => !prev)}
        />

        {notice && <div className="toast">You're all caught up. No new notifications.</div>}

        <div className="content">{children}</div>
      </main>
    </div>
  );
}

export default AppLayout;
