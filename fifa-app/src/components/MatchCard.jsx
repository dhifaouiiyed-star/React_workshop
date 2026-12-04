const statusColor = {
    Live: 'text-flag',
    Finished: 'text-ink/50',
    Upcoming: 'text-pitch',
};

function TeamRow({ logo, name, score, winner }) {
    return (
        <div className="flex items-center gap-3 py-2">
            <img src={logo} alt={name} className="h-8 w-8 object-contain" />
            <span className={`flex-1 ${winner ? 'font-semibold' : ''}`}>{name}</span>
            <span className="w-8 text-right font-display text-3xl font-bold tabular-nums leading-none">
                {score ?? '–'}
            </span>
        </div>
    );
}

function MatchCard({ team1, team2, logo1, logo2, score1, score2, date, time, status }) {
    const finished = status === 'Finished';

    return (
        <article className="border border-ink/15 bg-white">
            <div className="flex items-center justify-between border-b border-ink/10 px-4 py-2 text-sm">
                <span className="text-ink/60">
                    {date} · {time}
                </span>
                <span className={`flex items-center gap-1.5 font-display font-bold uppercase tracking-wider ${statusColor[status]}`}>
                    {status === 'Live' && <span className="h-2 w-2 animate-pulse rounded-full bg-flag" />}
                    {status}
                </span>
            </div>

            <div className="px-4 py-2">
                <TeamRow logo={logo1} name={team1} score={score1} winner={finished && score1 > score2} />
                <TeamRow logo={logo2} name={team2} score={score2} winner={finished && score2 > score1} />
            </div>
        </article>
    );
}

export default MatchCard;
