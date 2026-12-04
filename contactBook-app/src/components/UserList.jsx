import { useEffect, useState } from 'react';
import axios from 'axios';
import UserCard from './UserCard';

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');

    useEffect(() => {
        axios
            .get('https://jsonplaceholder.typicode.com/users')
            .then((response) => {
                setUsers(response.data);
            })
            .catch(() => {
                setError('Impossible de récupérer les contacts. Veuillez réessayer plus tard.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p className="py-20 text-center text-neutral-500">Chargement des contacts...</p>;
    }

    if (error) {
        return <p className="border-l-4 border-red-700 bg-red-50 px-4 py-3 text-red-800">{error}</p>;
    }

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <label className="block w-full sm:max-w-sm">
                    <span className="text-sm font-medium text-neutral-600">Rechercher par nom</span>
                    <input
                        type="text"
                        placeholder="Ex. Leanne"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="mt-1 w-full border border-neutral-300 px-3 py-2 outline-none focus:border-teal-ink"
                    />
                </label>
                <p className="text-sm text-neutral-600">
                    Nombre total de contacts : <span className="font-semibold text-neutral-900">{users.length}</span>
                    {search && <span> · {filteredUsers.length} résultat(s)</span>}
                </p>
            </div>

            <div className="mt-8 hidden grid-cols-[1.4fr_1.4fr_1.2fr_1fr] gap-4 border-b-2 border-neutral-900 pb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 md:grid">
                <span>Nom / Entreprise</span>
                <span>E-mail</span>
                <span>Téléphone</span>
                <span>Ville</span>
            </div>

            {filteredUsers.length === 0 ? (
                <p className="py-16 text-center text-neutral-500">Aucun contact ne correspond à votre recherche.</p>
            ) : (
                <ul className="border-t border-neutral-200 md:border-t-0">
                    {filteredUsers.map((user) => (
                        <UserCard
                            key={user.id}
                            name={user.name}
                            email={user.email}
                            phone={user.phone}
                            city={user.address.city}
                            company={user.company.name}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default UserList;
