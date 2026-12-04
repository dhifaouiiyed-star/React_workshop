import { Link, useLocation } from 'react-router-dom';

const links = [
    { to: '/', label: 'Home' },
    { to: '/destinations', label: 'Destinations' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
];

function Navbar() {
    const { pathname } = useLocation();

    const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

    return (
        <header className="border-b border-navy/15 bg-ivory">
            <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <Link to="/" className="font-serif text-xl">
                    Travel <em className="text-rust">Destinations</em>
                </Link>
                <ul className="flex gap-6 text-sm font-semibold uppercase tracking-wider">
                    {links.map((link) => (
                        <li key={link.to}>
                            <Link
                                to={link.to}
                                className={`border-b-2 pb-1 transition ${
                                    isActive(link.to)
                                        ? 'border-rust text-navy'
                                        : 'border-transparent text-navy/60 hover:text-navy'
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;
