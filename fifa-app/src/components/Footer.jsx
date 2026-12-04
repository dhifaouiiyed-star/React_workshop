function Footer() {
    return (
        <footer className="mt-24 border-t-2 border-ink">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-6 text-sm text-ink/60 sm:flex-row">
                <p>
                    <span className="font-display font-bold uppercase tracking-wide text-ink">FIFA App</span> · TP2 React,
                    Components & Props
                </p>
                <p>© {new Date().getFullYear()}</p>
            </div>
        </footer>
    );
}

export default Footer;
