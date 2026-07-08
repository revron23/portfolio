export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="ambient-vignette" />
      <div className="ambient-noise" />
    </div>
  );
}
