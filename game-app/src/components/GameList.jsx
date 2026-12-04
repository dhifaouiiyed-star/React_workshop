import { useSelector } from 'react-redux';
import GameCard from './GameCard';

function GameList({ onEdit, editingId }) {
    const games = useSelector((state) => state.games);

    if (games.length === 0) {
        return (
            <p className="border border-dashed border-ink/40 py-16 text-center font-mono text-sm text-ink/60">
                Your library is empty. Add your first game.
            </p>
        );
    }

    return (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {games.map((game) => (
                <GameCard key={game.id} game={game} onEdit={onEdit} isEditing={game.id === editingId} />
            ))}
        </div>
    );
}

export default GameList;
