import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap status">
      <h1>Page not found</h1>
      <p>That page moved or never existed.</p>
      <Link className="btn" href="/">
        Go home
      </Link>
    </main>
  );
}
