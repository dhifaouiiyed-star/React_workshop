function Teams({ teams }) {
    return (
        <div className="overflow-x-auto border border-ink/15 bg-white">
            <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-ink font-display text-sm uppercase tracking-wider text-ink/60">
                    <tr>
                        <th className="px-4 py-3 font-semibold">Club</th>
                        <th className="px-4 py-3 font-semibold">Country</th>
                        <th className="hidden px-4 py-3 font-semibold sm:table-cell">Stadium</th>
                        <th className="px-4 py-3 text-right font-semibold">Founded</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((team) => (
                        <tr key={team.id} className="border-t border-ink/10 hover:bg-paper/60">
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                    <img src={team.logo} alt="" className="h-8 w-8 object-contain" />
                                    <span className="font-semibold">{team.name}</span>
                                </div>
                            </td>
                            <td className="px-4 py-3 text-ink/70">{team.country}</td>
                            <td className="hidden px-4 py-3 text-ink/70 sm:table-cell">{team.stadium}</td>
                            <td className="px-4 py-3 text-right tabular-nums">{team.founded}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Teams;
