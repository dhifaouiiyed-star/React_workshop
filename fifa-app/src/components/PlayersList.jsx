import PlayerCard from './PlayerCard';

function PlayersList({ players }) {
    return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {players.map((player) => (
                <PlayerCard
                    key={player.id}
                    name={player.name}
                    team={player.team}
                    nationality={player.nationality}
                    jerseyNumber={player.jerseyNumber}
                    age={player.age}
                    image={player.image}
                    position={player.position}
                />
            ))}
        </div>
    );
}

export default PlayersList;
