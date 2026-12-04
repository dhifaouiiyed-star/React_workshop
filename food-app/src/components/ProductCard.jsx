import { useState } from 'react';

function ProductCard({ image, name, category, description, price }) {
    const [liked, setLiked] = useState(false);

    return (
        <article className="flex flex-col">
            <img src={image} alt={name} className="aspect-[4/3] w-full object-cover" />

            <div className="flex flex-1 flex-col pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-tomato">{category}</p>
                <h3 className="mt-1 font-serif text-2xl leading-tight">{name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{description}</p>

                <div className="mt-4 flex items-center justify-between border-t border-stone-300 pt-3 dark:border-stone-700">
                    <span className="text-lg font-semibold tabular-nums">{price.toFixed(2)} DT</span>

                    <button
                        onClick={() => setLiked(!liked)}
                        aria-label={liked ? 'Unlike' : 'Like'}
                        aria-pressed={liked}
                        className="p-1 transition hover:scale-110"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className={`h-6 w-6 ${liked ? 'fill-red-600 stroke-red-600' : 'fill-none stroke-stone-500 dark:stroke-stone-400'}`}
                            strokeWidth="1.8"
                        >
                            <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.3 4.5 7 4.5c2.1 0 3.6 1.1 5 2.9 1.4-1.8 2.9-2.9 5-2.9 3.7 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z" />
                        </svg>
                    </button>
                </div>
            </div>
        </article>
    );
}

export default ProductCard;
