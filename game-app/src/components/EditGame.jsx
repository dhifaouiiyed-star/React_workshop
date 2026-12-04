import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateGame } from '../Redux/gamesSlice';
import GameForm from './GameForm';

function EditGame({ selectedGame, onClose }) {
    // Load the selected game's information into the form
    const [game, setGame] = useState(selectedGame);
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setGame({ ...game, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateGame({ ...game, price: Number(game.price) }));
        onClose();
    };

    return (
        <div className="border border-signal bg-white p-5">
            <h2 className="mb-5 border-b border-signal pb-3 font-mono text-sm uppercase text-signal">Edit game</h2>
            <GameForm values={game} onChange={handleChange} onSubmit={handleSubmit} submitLabel="Save changes">
                <button
                    type="button"
                    onClick={onClose}
                    className="border border-ink px-4 py-2.5 text-sm font-medium transition hover:bg-bone"
                >
                    Cancel
                </button>
            </GameForm>
        </div>
    );
}

export default EditGame;
