import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addGame } from '../Redux/gamesSlice';
import GameForm from './GameForm';

const emptyGame = { title: '', genre: '', platform: '', price: '', image: '' };

function AddGame() {
    const [game, setGame] = useState(emptyGame);
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setGame({ ...game, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addGame({ ...game, id: Date.now(), price: Number(game.price) }));
        setGame(emptyGame);
    };

    return (
        <div className="border border-ink bg-white p-5">
            <h2 className="mb-5 border-b border-ink pb-3 font-mono text-sm uppercase">Add a game</h2>
            <GameForm values={game} onChange={handleChange} onSubmit={handleSubmit} submitLabel="Add game" />
        </div>
    );
}

export default AddGame;
