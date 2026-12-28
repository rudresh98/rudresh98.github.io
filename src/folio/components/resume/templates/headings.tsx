import { createElement, type ComponentProps } from "react";
import { useDecorativeResume } from "./decorative";

type HeadingProps = ComponentProps<"h1">;

/**
 * The resume's name and section titles. In the visitor's document they are
 * real <h1>-<h3>. In a decorative thumbnail they render as <resume-h1>-<resume-h3>,
 * unknown elements with no heading meaning, so a page that shows thirty
 * template previews still has one <h1> of its own. styles.css gives both
 * forms the same rules.
 */
function Heading({ level, ...props }: HeadingProps & { level: 1 | 2 | 3 }) {
  return createElement(
    useDecorativeResume() ? `resume-h${level}` : `h${level}`,
    props,
  );
}
export const H1 = (props: HeadingProps) => <Heading level={1} {...props} />;
export const H2 = (props: HeadingProps) => <Heading level={2} {...props} />;
export const H3 = (props: HeadingProps) => <Heading level={3} {...props} />;
