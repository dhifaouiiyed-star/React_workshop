function Navbar({ darkMode, toggleTheme }) {
    return (
        <header className="border-b border-stone-300 dark:border-stone-700">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                <span className="font-serif text-3xl">
                    Food <span className="text-tomato">App</span>
                </span>

                <button
                    onClick={toggleTheme}
                    className="border border-stone-800 px-4 py-1.5 text-sm font-medium transition hover:bg-stone-800 hover:text-cream dark:border-stone-300 dark:hover:bg-stone-200 dark:hover:text-stone-900"
                >
                    {darkMode ? 'Light mode' : 'Dark mode'}
                </button>
            </nav>
        </header>
    );
}

export default Navbar;
