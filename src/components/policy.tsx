// Renders PolicyStack's privacy and cookie policies with the site's links and scrolling tables.
import { Children } from "react";
import type { PolicyComponents } from "@policystack/react/policy";
import { newTabAttrs, tableLabel } from "@/lib/text";

// The Table slot receives the header row (a <thead>) followed by bare body
// rows, so keep the header and wrap the rest in an explicit <tbody>.
export const policyComponents: PolicyComponents = {
  Link: ({ node }) => (
    <a href={node.href} {...newTabAttrs(node.href)}>
      {node.value}
    </a>
  ),
  Table: ({ node, children }) => {
    const [header, ...rows] = Children.toArray(children);
    // Wide tables scroll inside their own box so the page never scrolls sideways on phones. The box
    // is named after the column headings, so screen readers can tell the page's tables apart.
    const headings = node.header.cells
      .map((cell) =>
        cell.children
          .map((inline) => inline.value)
          .join("")
          .trim(),
      )
      .filter(Boolean);
    return (
      <div className="scroll-region" role="region" aria-label={tableLabel(headings)} tabIndex={0}>
        <table>
          {header}
          <tbody>{rows}</tbody>
        </table>
      </div>
    );
  },
};
