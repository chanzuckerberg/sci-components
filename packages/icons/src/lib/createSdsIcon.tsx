/*
 * `IconBase` comes from the package root, the one entry that exports it by name
 * in both Phosphor's ES module and CommonJS builds. The deep `dist/lib/IconBase`
 * path does not: under `import` it resolves to a module whose only export is a
 * default, and under `require` to the CommonJS build, where `IconBase` is named.
 * No single import suits both, and bundlers that check imports against exports
 * at compile time, as Turbopack does, fail the build on the mismatch. The entry
 * Phosphor documents, `@phosphor-icons/react/lib`, points at a file it does not
 * ship.
 *
 * The root is a barrel of ~1,500 icons. Phosphor declares `"sideEffects": false`,
 * so production builds drop the ones that go unused, but a development build
 * may load all of them.
 */
import { IconBase, type Icon, type IconWeight } from "@phosphor-icons/react";
import { forwardRef, type ReactElement } from "react";

const WEIGHTS: IconWeight[] = [
  "thin",
  "light",
  "regular",
  "bold",
  "fill",
  "duotone",
];

/**
 * Build an SDS icon from a single drawing.
 *
 * Phosphor's icons carry six drawings, one per weight, and pick between them
 * from the `weight` prop. SDS icons are drawn once, so the same artwork is
 * registered under every weight: `weight` stays part of the API, and an icon set
 * by an ancestor `IconContext` or by a caller passing `weight` renders rather
 * than disappearing, it just does not change appearance.
 *
 * @param displayName The component name React DevTools shows.
 * @param art The contents of the icon's SVG, without its wrapping `<svg>`, drawn
 * on the 256x256 grid `IconBase` renders. A single `path` or, for artwork with
 * several, a `Fragment` of them; see `src/defs`.
 */
export function createSdsIcon(displayName: string, art: ReactElement): Icon {
  const weights = new Map<IconWeight, ReactElement>(
    WEIGHTS.map((weight) => [weight, art])
  );

  const SdsIcon: Icon = forwardRef((props, ref) => (
    <IconBase ref={ref} {...props} weights={weights} />
  ));

  SdsIcon.displayName = displayName;

  return SdsIcon;
}
