const STAR_PATH = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z';

function Star({ filled, className }) {
    return (
        <svg viewBox="0 0 24 24" className={`${className} ${filled ? 'fill-rust' : 'fill-navy/15'}`} aria-hidden="true">
            <path d={STAR_PATH} />
        </svg>
    );
}

// Star rating: read-only display, or clickable when an onChange handler is given.
function StarRating({ value, onChange, size = 'h-4 w-4' }) {
    const stars = [1, 2, 3, 4, 5];

    if (!onChange) {
        return (
            <div className="flex gap-0.5" aria-label={`Rating: ${value} out of 5`}>
                {stars.map((star) => (
                    <Star key={star} filled={star <= value} className={size} />
                ))}
            </div>
        );
    }

    return (
        <div className="flex gap-1">
            {stars.map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => onChange(star)}
                    aria-label={`${star} star${star > 1 ? 's' : ''}`}
                    className="transition hover:scale-110"
                >
                    <Star filled={star <= value} className={size} />
                </button>
            ))}
        </div>
    );
}

export default StarRating;
