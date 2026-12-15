import { Link } from 'react-router-dom';
export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl px-6 py-20 text-center">
      <h1 className="font-display text-4xl">Page not found</h1>
      <Link className="mt-6 inline-block underline" to="/">Return home</Link>
    </section>
  );
}
