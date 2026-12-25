import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

const RecruiterControls = createContext(null);

// Keep page-tool state shared by the primary header and the recruiter route.
export function RecruiterControlsProvider({ children }) {
  const { pathname } = useLocation();
  const isRecruiter = /^\/recruiter\/?$/.test(pathname);
  const [panel, setPanel] = useState(false);
  const [palette, setPalette] = useState(false);

  useEffect(() => {
    if (!isRecruiter) {
      setPanel(false);
      setPalette(false);
    }
  }, [isRecruiter]);

  const value = useMemo(
    () => ({ isRecruiter, panel, setPanel, palette, setPalette }),
    [isRecruiter, panel, palette],
  );

  return <RecruiterControls.Provider value={value}>{children}</RecruiterControls.Provider>;
}

export const useRecruiterControls = () => useContext(RecruiterControls);
