import { useParams, useNavigate, Link } from 'react-router-dom';
import StarRating from './StarRating';

function Details({ destinations }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const destination = destinations.find((d) => String(d.id) === id);

    if (!destination) {
        return (
            <div className="mx-auto max-w-3xl px-6 py-24 text-center">
                <h1 className="font-serif text-3xl">Destination not found</h1>
                <Link to="/destinations" className="mt-6 inline-block border-b border-navy text-sm font-semibold uppercase tracking-wider">
                    Back to destinations
                </Link>
            </div>
        );
    }

    const facts = [
        { label: 'Country', value: destination.country },
        { label: 'Flight duration', value: destination.flightDuration },
        { label: 'Airline', value: destination.airline },
        { label: 'Best season', value: destination.bestSeason },
        { label: 'Price', value: `${destination.price} DT` },
    ];

    return (
        <article className="mx-auto max-w-6xl px-6 py-12">
            <img src={destination.image} alt={destination.title} className="aspect-[21/9] w-full object-cover" />

            <div className="mt-10 grid gap-12 md:grid-cols-[1fr_320px]">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rust">{destination.country}</p>
                    <h1 className="mt-2 font-serif text-5xl">{destination.title}</h1>
                    <div className="mt-4">
                        <StarRating value={destination.rating} size="h-5 w-5" />
                    </div>
                    <p className="mt-6 text-lg leading-relaxed text-navy/80">{destination.description}</p>

                    <div className="mt-10 flex flex-wrap items-center gap-6">
                        <button
                            onClick={() => navigate('/')}
                            className="bg-navy px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ivory transition hover:bg-rust"
                        >
                            Return Home
                        </button>
                        <Link
                            to="/destinations"
                            className="border-b border-navy pb-0.5 text-sm font-semibold uppercase tracking-wider hover:border-rust hover:text-rust"
                        >
                            All destinations
                        </Link>
                    </div>
                </div>

                <aside>
                    <h2 className="border-b border-navy pb-2 text-xs font-semibold uppercase tracking-[0.2em]">Trip details</h2>
                    <dl>
                        {facts.map((fact) => (
                            <div key={fact.label} className="flex justify-between gap-4 border-b border-navy/15 py-3">
                                <dt className="text-navy/60">{fact.label}</dt>
                                <dd className="text-right font-semibold">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </div>
        </article>
    );
}

export default Details;
