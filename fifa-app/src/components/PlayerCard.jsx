function PlayerCard({ name, team, nationality, jerseyNumber, age, image, position }) {
    return (
        <article className="border border-ink/15 bg-white">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                <img src={image} alt={name} className="h-full w-full object-cover" />
                {position && (
                    <span className="absolute bottom-0 left-0 bg-ink px-3 py-1 font-display text-sm font-semibold uppercase tracking-wider text-paper">
                        {position}
                    </span>
                )}
            </div>

            <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="font-display text-2xl font-bold uppercase leading-none">{name}</h3>
                        <p className="mt-1 text-sm font-medium text-pitch">{team}</p>
                    </div>
                    <span className="font-display text-4xl font-extrabold leading-none text-ink/20">{jerseyNumber}</span>
                </div>

                <dl className="mt-4 text-sm">
                    <div className="flex justify-between border-t border-ink/10 py-1.5">
                        <dt className="text-ink/50">Nationality</dt>
                        <dd className="font-medium">{nationality}</dd>
                    </div>
                    <div className="flex justify-between border-t border-ink/10 py-1.5">
                        <dt className="text-ink/50">Jersey number</dt>
                        <dd className="font-medium">{jerseyNumber}</dd>
                    </div>
                    <div className="flex justify-between border-t border-ink/10 py-1.5">
                        <dt className="text-ink/50">Age</dt>
                        <dd className="font-medium">{age}</dd>
                    </div>
                </dl>
            </div>
        </article>
    );
}

export default PlayerCard;
