export function CameraFallback({ failed = false }: { failed?: boolean }) {
  return (
    <div className="actor-fallback" role="status">
      <p className="meta-label">
        {failed ? "3D camera unavailable · Continue exploring below" : "Preparing the camera"}
      </p>
    </div>
  );
}
