import { useState } from 'react';
import DestinationCard from './DestinationCard';
import AddDestinationModal from './AddDestinationModal';

function Destinations({ destinations, onAdd }) {
    const [search, setSearch] = useState('');
    const [minRating, setMinRating] = useState(0);
    const [showModal, setShowModal] = useState(false);

    // Both filters are applied together
    const filteredDestinations = destinations.filter(
        (destination) =>
            destination.title.toLowerCase().includes(search.toLowerCase()) &&
            destination.rating >= minRating
    );

    return (
        <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="flex flex-col justify-between gap-4 border-b border-navy pb-6 sm:flex-row sm:items-end">
                <div>
                    <h1 className="font-serif text-4xl sm:text-5xl">Destinations</h1>
                    <p className="mt-2 text-navy/60">
                        {filteredDestinations.length} of {destinations.length} destinations
                    </p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-navy px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ivory transition hover:bg-rust"
                >
                    Add destination
                </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_220px]">
                <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-wider text-navy/60">Search by title</span>
                    <input
                        type="text"
                        placeholder="e.g. Paris"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="mt-1 w-full border-b border-navy/30 bg-transparent py-2 outline-none placeholder:text-navy/30 focus:border-rust"
                    />
                </label>
                <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-wider text-navy/60">Rating</span>
                    <select
                        value={minRating}
                        onChange={(e) => setMinRating(Number(e.target.value))}
                        className="mt-1 w-full border-b border-navy/30 bg-transparent py-2 outline-none focus:border-rust"
                    >
                        <option value={0}>All ratings</option>
                        <option value={5}>5 stars</option>
                        <option value={4}>4 stars and up</option>
                        <option value={3}>3 stars and up</option>
                        <option value={2}>2 stars and up</option>
                        <option value={1}>1 star and up</option>
                    </select>
                </label>
            </div>

            {filteredDestinations.length === 0 ? (
                <p className="py-20 text-center font-serif text-xl italic text-navy/50">
                    No destination matches your search.
                </p>
            ) : (
                <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredDestinations.map((destination) => (
                        <DestinationCard key={destination.id} destination={destination} />
                    ))}
                </div>
            )}

            <AddDestinationModal show={showModal} onClose={() => setShowModal(false)} onAdd={onAdd} />
        </div>
    );
}

export default Destinations;
