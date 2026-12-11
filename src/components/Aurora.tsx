/**
 * Fixed, slowly drifting blue aurora behind the whole page.
 * Purely decorative: no pointer events and hidden from assistive tech.
 */
export const Aurora = () => (
  <div className="aurora" aria-hidden="true">
    <div className="aurora-glow aurora-glow-a" />
    <div className="aurora-glow aurora-glow-b" />
    <div className="aurora-glow aurora-glow-c" />
    <div className="aurora-glow aurora-glow-d" />
  </div>
);
