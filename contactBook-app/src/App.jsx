import UserList from './components/UserList';

function App() {
    return (
        <div className="min-h-screen">
            <header className="border-b border-neutral-200">
                <div className="mx-auto max-w-6xl px-6 py-8">
                    <h1 className="text-3xl font-bold tracking-tight">ContactBook</h1>
                    <p className="mt-1 text-neutral-600">
                        Répertoire de contacts, données récupérées depuis l'API JSONPlaceholder.
                    </p>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-6 py-10">
                <UserList />
            </main>
        </div>
    );
}

export default App;
