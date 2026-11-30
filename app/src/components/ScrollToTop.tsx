import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

/** Start each newly opened page at the top; back/forward keeps the browser's own scroll position. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  const navType = useNavigationType();
  useLayoutEffect(() => {
    if (navType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navType]);
  return null;
}
