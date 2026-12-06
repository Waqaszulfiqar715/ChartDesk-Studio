import { useEffect } from "react";

/** Set the document title for the current page (appends the brand name). */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
