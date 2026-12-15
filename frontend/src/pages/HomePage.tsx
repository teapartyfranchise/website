import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <section className="grid min-h-[65vh] flex-1 place-items-center px-6 py-20 text-center">
      <div className="max-w-4xl">
        <p className="mb-6 text-sm tracking-[0.25em] text-white/80">EST. 2023 · CHEERS WITH US</p>
        <h1 className="font-display text-4xl leading-tight sm:text-6xl lg:text-7xl">Every sip. A little celebration.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">Freshly brewed moments, delicious flavours and unforgettable experiences.</p>
        <Link to="/our-story" className="mt-8 inline-flex rounded-full bg-brand-light px-7 py-3 font-semibold text-brand-dark">Our story</Link>
      </div>
    </section>
  );
}
