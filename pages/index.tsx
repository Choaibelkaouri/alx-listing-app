import Head from 'next/head';
import { SAMPLE_LISTINGS, APP_NAME } from '../constants';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>{APP_NAME}</title>
        <meta name="description" content="A modern Airbnb-style listing page scaffold with Next.js + TailwindCSS" />
      </Head>

      <main className="min-h-screen bg-white">
        <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <h1 className="text-xl font-semibold">{APP_NAME}</h1>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost">Login</Button>
              <Button size="sm" variant="primary">Sign up</Button>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between pt-8 pb-4">
            <div>
              <h2 className="text-2xl font-semibold">Explore stays</h2>
              <p className="text-sm text-gray-600">Handpicked demo listings to validate the scaffold.</p>
            </div>
            <Button variant="secondary">Filters</Button>
          </div>

          <div className="grid grid-cols-1 gap-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_LISTINGS.map((item) => (
              <Card
                key={item.id}
                title={item.title}
                imageSrc={item.imageSrc}
                location={item.location}
                pricePerNight={item.pricePerNight}
                rating={item.rating}
                onClick={() => alert(`Selected: ${item.title}`)}
              />
            ))}
          </div>

          <div className="flex justify-center pb-20">
            <Button size="lg" variant="primary" onClick={() => alert('Load more (stub)')}>Load more</Button>
          </div>
        </section>

        <footer className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600">
            © {new Date().getFullYear()} {APP_NAME}. For educational purposes.
          </div>
        </footer>
      </main>
    </>
  );
}
