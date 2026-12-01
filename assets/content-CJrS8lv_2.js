import{i as e}from"./preload-helper-BdFrVu1K.js";var t,n=e((()=>{t=`<h1>Popover</h1>
<h2>Source Code</h2>
<p>
  The component's source code in the SDS codebase can be found
  <a
    href="https://github.com/chanzuckerberg/sci-components/blob/main/packages/components/src/core/Popover/index.tsx"
  >
    here
  </a>
  .
</p>
<h2>Import</h2>
<div class="sds-doc-code-snippet">
  <figure>
    <figcaption>React TypeScript</figcaption>
    <pre><code class="sds-doc-codeblock-content language-tsx">import { Popover } from "@czi-sds/components";</code></pre>
  </figure>
</div>
<h2>Code examples</h2>
<h3><strong>Default Popover</strong></h3>
<p>
  The least a popover needs: an anchor kept in state, an
  <code>open</code> derived from it, and an <code>onClose</code> that clears it.
  It opens below the trigger, with the 8px gap the SDS defaults provide.
</p>
<div class="sds-doc-example" data-example="core/Popover/DefaultPopover"></div>
<h3><strong>Positioning</strong></h3>
<p>
  <code>anchorOrigin</code> picks the point on the trigger and
  <code>transformOrigin</code> the point on the popover that meets it. Because
  SDS's defaults are replaced rather than merged, each of these pairs writes the
  gap back in as a negative number.
</p>
<div
  class="sds-doc-example"
  data-example="core/Popover/PopoverPositioning"
></div>
<h3><strong>Popover with rich content</strong></h3>
<p>
  Anything React can render goes on the paper. A popover holding more than a
  sentence wants a width, which is set through <code>slotProps.paper</code>, and
  a little more room than the paper's 6px and 12px, which the content adds
  itself.
</p>
<div
  class="sds-doc-example"
  data-example="core/Popover/PopoverWithRichContent"
></div>
<h3><strong>Opening at the cursor</strong></h3>
<p>
  With <code>anchorReference</code> set to <code>"anchorPosition"</code> the
  popover is placed at a point rather than against an element, which is what a
  right-click menu needs. The vertical offset in the SDS
  <code>transformOrigin</code> applies here too, so the popover sits 8px below
  the cursor.
</p>
<div
  class="sds-doc-example"
  data-example="core/Popover/PopoverAtCursorPosition"
></div>
<h2>SDS vs MUI</h2>
<p>
  SDS Popover is a thin wrapper around MUI's Popover.
  <code>PopoverProps</code> is MUI's own type re-exported unchanged, so there
  are no sds-prefixed props and everything in the MUI documentation applies.
  What SDS contributes is two positioning defaults and the styling of the paper
  the content sits on:
</p>
<ul class="sds-doc-bullet-list">
  <li>
    <p>
      <code>anchorOrigin</code>: set to
      <code>{ vertical: "bottom", horizontal: "left" }</code>, where MUI's
      default is <code>"top"</code>/<code>"left"</code>. An SDS popover
      therefore opens below its anchor and aligned to its left edge, rather than
      on top of it.
    </p>
  </li>
  <li>
    <p>
      <code>transformOrigin</code>: set to
      <code>{ vertical: -8, horizontal: 0 }</code>, taken from the
      <code>s</code> space token. A number is subtracted from the anchor point
      rather than naming a corner, so a negative eight reads as an 8px gap
      between the anchor and the popover.
    </p>
  </li>
  <li>
    <p>
      <strong>Both defaults are spread before your props,</strong>
      which means each one is replaced whole rather than merged. Passing a
      <code>transformOrigin</code> of your own drops the 8px gap unless you
      write it back in, and the same is true of <code>anchorOrigin</code>.
    </p>
  </li>
  <li>
    <p>
      <strong>The paper is restyled:</strong>
      the surface colour comes from the theme's <code>surfacePrimary</code>,
      corners are the <code>l</code> radius (6px), the shadow is <code>m</code>,
      and there is a hairline in <code>borderSecondary</code> at 15% opacity.
      SDS also sets <code>background-image: none</code>, which removes the tint
      MUI's Paper paints over surfaces in dark mode.
    </p>
  </li>
  <li>
    <p>
      <strong>The hairline is an outline, not a border.</strong>
      It is drawn outside the paper's box, so it never adds to the popover's
      size or shifts the content inside it.
    </p>
  </li>
  <li>
    <p>
      <strong>elevation has no visible effect.</strong>
      SDS sets the shadow on the paper with enough specificity to win over MUI's
      elevation styles, so every popover carries the same one.
    </p>
  </li>
  <li>
    <p>
      <strong>The paper already has padding</strong>
      of 6px vertically and 12px horizontally, and it is best treated as fixed:
      SDS sets it through a descendant selector on the popover's root, which
      outranks an <code>sx</code> on the paper slot. Content that needs more
      room should add its own padding rather than try to replace what is there.
    </p>
  </li>
</ul>
<h2>MUI Documentation</h2>
<p>
  Documentation for the underlying MUI component can be found
  <a href="https://mui.com/material-ui/react-popover/">here</a>
  , and its full API
  <a href="https://mui.com/material-ui/api/popover/">here</a>
  .
</p>
<h2>Behavior and accessibility</h2>
<ul class="sds-doc-bullet-list">
  <li>
    <p>
      A Popover is built on MUI's Modal. It renders in a portal at the end of
      the document, traps focus while it is open, hides the rest of the page
      from assistive technology, and locks the page's scroll. It is a modal
      surface that happens to be anchored, not a floating layer over a page that
      carries on as normal.
    </p>
  </li>
  <li>
    <p>
      The backdrop is invisible but present, so a click anywhere outside the
      popover is caught by it rather than by whatever is underneath.
      <code>onClose</code> is called with the event and a reason:
      <code>"backdropClick"</code> or <code>"escapeKeyDown"</code>. Closing is
      left to you, since the open state is yours.
    </p>
  </li>
  <li>
    <p>
      <strong>anchorEl has to be state, not a ref.</strong>
      The popover measures the anchor while rendering, so it needs a render to
      happen once the element is known. Storing the trigger in a ref leaves the
      popover with nothing to measure on the first open.
    </p>
  </li>
  <li>
    <p>
      Nothing at all is rendered while <code>open</code> is <code>false</code>,
      so the content is mounted fresh on each open and its state starts over.
      Pass <code>keepMounted</code> to keep it in the document instead, worth it
      when the content is expensive to build or has to stay findable by an
      in-page search.
    </p>
  </li>
  <li>
    <p>
      The position is worked out when the popover opens and again on window
      resize; it does not follow its anchor. Page scroll is locked while it is
      open, so this is usually enough, but an anchor inside a box that scrolls
      on its own can be scrolled away from its popover. With
      <code>disableScrollLock</code> the page can scroll, and the popover is
      placed again each time the window scrolls.
    </p>
  </li>
  <li>
    <p>
      A popover that would fall off the screen is pulled back inside, leaving
      <code>marginThreshold</code> (16px) between it and the edge. Unlike
      Tooltip, it does not flip to the other side of its anchor.
    </p>
  </li>
  <li>
    <p>
      Give the popover an <code>id</code> and point the trigger at it with
      <code>aria-describedby</code> while it is open, so the popover is
      announced as the description of the control that opened it.
    </p>
  </li>
  <li>
    <p>
      Popover is the plain anchored surface the richer overlays are built from,
      and it is often not the component to reach for directly. Use Tooltip for a
      short hint on hover, DropdownMenu or Menu for a list of choices, Dialog
      for a task that should interrupt the page, and Popover for anchored
      content that none of those describe.
    </p>
  </li>
</ul>
<h2>Props</h2>
<p>
  Popover takes MUI's props and adds none of its own. The ones needed to get a
  popover working, and those whose SDS defaults differ from MUI's, are listed
  below. See the MUI documentation for the rest.
</p>
<table class="sds-doc-table">
  <tr>
    <td><p>Name</p></td>
    <td><p>Type</p></td>
    <td><p>Default</p></td>
    <td><p>Description</p></td>
  </tr>
  <tr>
    <td>
      <p><code>open</code></p>
    </td>
    <td>
      <p><code>boolean</code></p>
    </td>
    <td><p>-</p></td>
    <td>
      <p>
        Required. Whether the popover is shown. Usually derived from whether an
        anchor has been recorded.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>anchorEl</code></p>
    </td>
    <td>
      <p><code>HTMLElement | (() =&gt; HTMLElement) | null</code></p>
    </td>
    <td><p>-</p></td>
    <td>
      <p>
        The element the popover is positioned against. Keep it in state so that
        setting it causes the render the popover needs in order to measure it.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>onClose</code></p>
    </td>
    <td>
      <p><code>(event, reason) =&gt; void</code></p>
    </td>
    <td><p>-</p></td>
    <td>
      <p>
        Called on backdrop click and on Escape, with
        <code>"backdropClick"</code> or <code>"escapeKeyDown"</code> as the
        reason. Closing the popover is up to you.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>children</code></p>
    </td>
    <td>
      <p><code>ReactNode</code></p>
    </td>
    <td><p>-</p></td>
    <td>
      <p>
        The content, placed straight onto the paper, which has already padded
        itself by 6px and 12px.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>anchorOrigin</code></p>
    </td>
    <td>
      <p><code>{ vertical: "top" | "center" | "bottom" | number,</code></p>
      <p><code>horizontal: "left" | "center" | "right" | number }</code></p>
    </td>
    <td>
      <p><code>{ vertical: "bottom", horizontal: "left" }</code></p>
    </td>
    <td>
      <p>
        The point on the anchor the popover attaches to. SDS changes MUI's
        vertical default from <code>"top"</code> to <code>"bottom"</code>.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>transformOrigin</code></p>
    </td>
    <td>
      <p><code>{ vertical: "top" | "center" | "bottom" | number,</code></p>
      <p><code>horizontal: "left" | "center" | "right" | number }</code></p>
    </td>
    <td>
      <p><code>{ vertical: -8, horizontal: 0 }</code></p>
    </td>
    <td>
      <p>
        The point on the popover that meets the anchor's. The negative eight is
        what produces the gap; passing your own value replaces it.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>anchorReference</code></p>
    </td>
    <td>
      <p><code>"anchorEl" | "anchorPosition" | "none"</code></p>
    </td>
    <td>
      <p><code>"anchorEl"</code></p>
    </td>
    <td>
      <p>
        Whether to position against an element, a point on the page, or nothing
        at all. <code>"anchorPosition"</code> is how a popover opens at the
        cursor.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>anchorPosition</code></p>
    </td>
    <td>
      <p><code>{ top: number, left: number }</code></p>
    </td>
    <td><p>-</p></td>
    <td>
      <p>
        The point to open at, in viewport coordinates. Read only when
        <code>anchorReference</code> is <code>"anchorPosition"</code>.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>slotProps</code></p>
    </td>
    <td>
      <p><code>{ paper, backdrop, root, transition }</code></p>
    </td>
    <td><p>-</p></td>
    <td>
      <p>
        Props for the parts the popover is made of.
        <code>slotProps.paper</code> is where a width or a max height belongs;
        the padding there is SDS's and outranks an <code>sx</code> on the slot.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>marginThreshold</code></p>
    </td>
    <td>
      <p><code>number</code></p>
    </td>
    <td>
      <p><code>16</code></p>
    </td>
    <td>
      <p>
        How much room is kept between the popover and the edge of the window
        when it has to be pulled back on screen.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>keepMounted</code></p>
    </td>
    <td>
      <p><code>boolean</code></p>
    </td>
    <td>
      <p><code>false</code></p>
    </td>
    <td>
      <p>
        Keeps the content in the document while closed, preserving its state at
        the cost of rendering it up front.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>disableScrollLock</code></p>
    </td>
    <td>
      <p><code>boolean</code></p>
    </td>
    <td>
      <p><code>false</code></p>
    </td>
    <td>
      <p>
        Lets the page scroll while the popover is open. The popover follows its
        anchor as the window scrolls, but not when a box around the anchor
        scrolls on its own.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>disablePortal</code></p>
    </td>
    <td>
      <p><code>boolean</code></p>
    </td>
    <td>
      <p><code>false</code></p>
    </td>
    <td>
      <p>
        Renders the popover where it is written rather than at the end of the
        document, which puts it back within reach of an ancestor's overflow.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>elevation</code></p>
    </td>
    <td>
      <p><code>number</code></p>
    </td>
    <td>
      <p><code>8</code></p>
    </td>
    <td>
      <p>
        MUI's prop. It has no visible effect, since SDS sets the paper's shadow
        itself.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <p><code>transitionDuration</code></p>
    </td>
    <td>
      <p><code>number | { appear, enter, exit } | "auto"</code></p>
    </td>
    <td>
      <p><code>"auto"</code></p>
    </td>
    <td>
      <p>
        How long the grow transition runs. <code>"auto"</code> scales it to the
        size of the popover.
      </p>
    </td>
  </tr>
</table>
`}));export{n,t};