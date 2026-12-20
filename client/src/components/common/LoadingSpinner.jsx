export default function LoadingSpinner({ label = 'Loading...', fullScreen = false }) {
  const inner = (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-sage/40 border-t-forest" />
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-bark/60">{label}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">{inner}</div>
    );
  }
  return inner;
}
