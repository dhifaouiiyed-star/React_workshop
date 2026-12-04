import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
            <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rust">Travel Destinations</p>
                <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">Where will you go next?</h1>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-navy/70">
                    Browse our selection of destinations, compare prices and ratings, and read the practical
                    details of each trip: flight time, airline and the best season to visit.
                </p>
                <Link
                    to="/destinations"
                    className="mt-8 inline-block bg-navy px-7 py-3 text-sm font-semibold uppercase tracking-wider text-ivory transition hover:bg-rust"
                >
                    Browse destinations
                </Link>
            </div>

            <figure>
                <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200"
                    alt="Tropical beach"
                    className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="mt-2 text-sm italic text-navy/50">Turquoise water and white sand.</figcaption>
            </figure>
        </section>
    );
}

export default Home;
