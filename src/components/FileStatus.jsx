export default function FileStatus({ lastSaved, saving, error }) {
  return (
    <div className="file-status">
      {error ? (
        <span className="save-indicator unsaved" title={error}>Save error</span>
      ) : saving ? (
        <span className="save-indicator saving">Saving...</span>
      ) : lastSaved ? (
        <span className="save-indicator saved">
          Saved {new Date(lastSaved).toLocaleTimeString()}
        </span>
      ) : null}
    </div>
  );
}
