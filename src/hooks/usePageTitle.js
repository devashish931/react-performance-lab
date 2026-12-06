import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { navigation } from "../data/navigation";

function usePageTitle() {
  const { pathname } = useLocation();

  const title = navigation.find((item) => item.path === pathname)?.label || "Admin";

  useEffect(() => {
    document.title = `Northstar | ${title}`;
  }, [title]);

  return title;
}

export default usePageTitle;
