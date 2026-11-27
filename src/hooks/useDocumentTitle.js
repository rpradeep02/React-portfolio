import { useEffect } from "react";

// Sets the tab title while a page is open, then restores the one in index.html.
export const useDocumentTitle = (title) => {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | Pradeep Kumar`;
    return () => {
      document.title = previous;
    };
  }, [title]);
};
