import { createContext, useContext } from "react";

/**
 * True inside a resume that is shown as a picture of a template (the gallery,
 * the landing page, the design panel) and not as the visitor's document.
 * There its sample name and section titles must not read as the page's own
 * headings, and its sample links must not be links.
 */
export const DecorativeResumeContext = createContext(false);
export const useDecorativeResume = () => useContext(DecorativeResumeContext);
