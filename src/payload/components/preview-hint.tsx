/** One line next to the buttons of an edit screen, so editors know how drafts and Preview work. */
export function PreviewHint() {
  return (
    <span style={{ fontSize: 13, color: "var(--theme-elevation-500)", maxWidth: 260, lineHeight: 1.35 }}>
      Saved as a draft. Visitors see your changes after <strong>Publish</strong>.
    </span>
  );
}
