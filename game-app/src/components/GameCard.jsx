import { useDispatch } from 'react-redux';
import { deleteGame } from '../Redux/gamesSlice';

function GameCard({ game, onEdit, isEditing }) {
    const dispatch = useDispatch();

    return (
        <article className={`flex flex-col border bg-white ${isEditing ? 'border-signal outline outline-1 outline-signal' : 'border-ink'}`}>
            <img src={game.image} alt={game.title} className="aspect-[16/10] w-full border-b border-ink object-cover" />

            <div className="flex flex-1 flex-col p-4">
                <dl className="grid grid-cols-2 gap-2 font-mono text-xs uppercase">
                    <div>
                        <dt className="text-ink/50">Genre</dt>
                        <dd>{game.genre}</dd>
                    </div>
                    <div>
                        <dt className="text-ink/50">Platform</dt>
                        <dd>{game.platform}</dd>
                    </div>
                </dl>

                <h3 className="mt-3 flex-1 text-lg font-semibold leading-snug">{game.title}</h3>

                <p className="mt-3 font-mono text-xl font-medium">{game.price} DT</p>
            </div>

            <div className="grid grid-cols-2 border-t border-ink text-sm font-medium">
                <button onClick={() => onEdit(game)} className="py-2.5 transition hover:bg-ink hover:text-bone">
                    Edit
                </button>
                <button
                    onClick={() => dispatch(deleteGame(game.id))}
                    className="border-l border-ink py-2.5 text-signal transition hover:bg-signal hover:text-white"
                >
                    Delete
                </button>
            </div>
        </article>
    );
}

export default GameCard;
