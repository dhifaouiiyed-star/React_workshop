import { useState } from 'react';
import { useSelector } from 'react-redux';
import GameList from './components/GameList';
import AddGame from './components/AddGame';
import EditGame from './components/EditGame';

function App() {
    const [selectedGame, setSelectedGame] = useState(null);
    const games = useSelector((state) => state.games);
    const total = games.reduce((sum, game) => sum + Number(game.price), 0);

    return (
        <div className="min-h-screen">
            <header className="border-b border-ink">
                <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-6 py-6">
                    <div>
                        <p className="font-mono text-xs uppercase text-ink/60">Collection manager</p>
                        <h1 className="text-4xl font-bold tracking-tight">Game Library</h1>
                    </div>
                    <dl className="flex gap-8 font-mono text-sm">
                        <div>
                            <dt className="text-xs uppercase text-ink/50">Games</dt>
                            <dd className="text-lg">{games.length}</dd>
                        </div>
                        <div>
                            <dt className="text-xs uppercase text-ink/50">Total value</dt>
                            <dd className="text-lg">{total} DT</dd>
                        </div>
                    </dl>
                </div>
            </header>

            <main className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1fr_320px]">
                <section>
                    <GameList
                        editingId={selectedGame?.id}
                        onEdit={(game) => {
                            setSelectedGame(game);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    />
                </section>

                <aside className="order-first lg:sticky lg:top-6 lg:order-none lg:self-start">
                    {selectedGame ? (
                        <EditGame key={selectedGame.id} selectedGame={selectedGame} onClose={() => setSelectedGame(null)} />
                    ) : (
                        <AddGame />
                    )}
                </aside>
            </main>
        </div>
    );
}

export default App;
