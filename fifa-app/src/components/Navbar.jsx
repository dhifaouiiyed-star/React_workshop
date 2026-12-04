const links = [
    { href: '#players', label: 'Players' },
    { href: '#matches', label: 'Matches' },
    { href: '#teams', label: 'Teams' },
];

function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-ink text-paper">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
                <a href="#" className="flex items-baseline gap-2 font-display text-2xl font-extrabold uppercase tracking-wide">
                    FIFA
                    <span className="text-sm font-semibold tracking-[0.2em] text-paper/60">App</span>
                </a>
                <ul className="flex gap-6">
                    {links.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="font-display text-base font-semibold uppercase tracking-wider text-paper/80 hover:text-paper hover:underline hover:underline-offset-8"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;
