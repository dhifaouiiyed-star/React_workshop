import { Link } from 'react-router-dom';
import StarRating from './StarRating';

function DestinationCard({ destination }) {
    const { id, image, title, description, price, rating, country } = destination;

    return (
        <article className="flex flex-col">
            <img src={image} alt={title} className="aspect-[3/2] w-full object-cover" />

            <div className="flex flex-1 flex-col pt-4">
                {country && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy/50">{country}</p>}

                <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl">{title}</h3>
                    <span className="shrink-0 font-semibold tabular-nums">{price} DT</span>
                </div>

                <div className="mt-2">
                    <StarRating value={rating} />
                </div>

                <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-navy/70">{description}</p>

                <Link
                    to={`/destinations/${id}`}
                    className="mt-4 self-start border-b border-navy pb-0.5 text-sm font-semibold uppercase tracking-wider transition hover:border-rust hover:text-rust"
                >
                    View Details
                </Link>
            </div>
        </article>
    );
}

export default DestinationCard;
