"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="wrap state-page">
      <div className="status">Error</div>
      <h1>
        Something went <em>wrong</em>
      </h1>
      <p>An unexpected display error occurred. Please try reloading.</p>
      <div className="actions">
        <button type="button" className="pill primary" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
