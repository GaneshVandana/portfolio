import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap state-page">
      <div className="status">404</div>
      <h1>
        Page not <em>found</em>
      </h1>
      <p>The page you requested does not exist or has moved.</p>
      <div className="actions">
        <Link className="pill primary" href="/">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
