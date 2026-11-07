import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1>This page isn’t here.</h1>
      <p>That address may have changed. Head back to the portfolio to find your way around.</p>
      <Link className="action-link action-link--primary" href="/">Back home <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
