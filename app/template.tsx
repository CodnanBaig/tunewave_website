import type { ReactNode } from "react";

/**
 * Wraps route segments so navigations can run a subtle enter animation (see `.tw-site-page-enter` in `globals.css`).
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="tw-site-page-enter min-h-0">{children}</div>;
}
