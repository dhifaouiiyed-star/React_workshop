import Navbar from './components/Navbar';
import PlayersList from './components/PlayersList';
import MatchesList from './components/MatchesList';
import Teams from './components/Teams';
import Footer from './components/Footer';

function App() {
    const players = [
        {
            id: 1,
            name: 'Lamine Yamal',
            team: 'FC Barcelona',
            nationality: 'Spain',
            jerseyNumber: 10,
            age: 19,
            position: 'Winger',
            image: 'https://i.pinimg.com/736x/64/80/fc/6480fc6d97ca1e4752b3718283bbb93f.jpg',
        },
        {
            id: 2,
            name: 'Pedri',
            team: 'FC Barcelona',
            nationality: 'Spain',
            jerseyNumber: 8,
            age: 24,
            position: 'Midfielder',
            image: 'https://i.pinimg.com/736x/e2/98/70/e29870eefe68c72e048131ec15e094d8.jpg',
        },
        {
            id: 3,
            name: 'Kylian Mbappé',
            team: 'Real Madrid',
            nationality: 'France',
            jerseyNumber: 10,
            age: 27,
            position: 'Forward',
            image: 'https://i.pinimg.com/736x/8c/78/fd/8c78fdeda42f75009ebdc924c559ff1a.jpg',
        },
        {
            id: 4,
            name: 'Jude Bellingham',
            team: 'Real Madrid',
            nationality: 'England',
            jerseyNumber: 5,
            age: 23,
            position: 'Midfielder',
            image: 'https://i.pinimg.com/736x/39/cc/74/39cc74fed07dac3c59df2f419621199f.jpg',
        },
        {
            id: 5,
            name: 'Erling Haaland',
            team: 'Manchester City',
            nationality: 'Norway',
            jerseyNumber: 9,
            age: 26,
            position: 'Striker',
            image: 'https://i.pinimg.com/736x/de/cb/a2/decba24cc9bb55e6db2e51451d6fbb4e.jpg',
        },
        {
            id: 6,
            name: 'Mohamed Salah',
            team: 'Liverpool',
            nationality: 'Egypt',
            jerseyNumber: 11,
            age: 34,
            position: 'Winger',
            image: 'https://i.pinimg.com/736x/c4/32/f5/c432f5258186cf955ac5b0cf8af1284b.jpg',
        },
        {
            id: 7,
            name: 'Ousmane Dembélé',
            team: 'Paris Saint-Germain',
            nationality: 'France',
            jerseyNumber: 10,
            age: 29,
            position: 'Forward',
            image: 'https://i.pinimg.com/736x/d6/ea/d6/d6ead695a3097b698df2eb38cf4640e7.jpg',
        },
        {
            id: 8,
            name: 'Harry Kane',
            team: 'Bayern Munich',
            nationality: 'England',
            jerseyNumber: 9,
            age: 33,
            position: 'Striker',
            image: 'https://i.pinimg.com/736x/ba/ba/4f/baba4f1347e08e1c35f15f0ac989c4e9.jpg',
        },
    ];

    const matches = [
        {
            id: 1,
            team1: 'FC Barcelona',
            team2: 'Real Madrid',
            logo1: 'https://crests.football-data.org/81.png',
            logo2: 'https://crests.football-data.org/86.png',
            score1: 3,
            score2: 2,
            date: '2026-12-10',
            time: '20:00',
            status: 'Finished',
        },
        {
            id: 2,
            team1: 'Paris Saint-Germain',
            team2: 'Bayern Munich',
            logo1: 'https://crests.football-data.org/524.png',
            logo2: 'https://crests.football-data.org/5.png',
            score1: 1,
            score2: 1,
            date: '2026-12-12',
            time: '21:00',
            status: 'Live',
        },
        {
            id: 3,
            team1: 'Manchester City',
            team2: 'Liverpool',
            logo1: 'https://crests.football-data.org/65.png',
            logo2: 'https://crests.football-data.org/64.png',
            score1: null,
            score2: null,
            date: '2026-12-15',
            time: '18:30',
            status: 'Upcoming',
        },
        {
            id: 4,
            team1: 'Juventus',
            team2: 'Inter Milan',
            logo1: 'https://crests.football-data.org/109.png',
            logo2: 'https://crests.football-data.org/108.png',
            score1: 0,
            score2: 2,
            date: '2026-12-08',
            time: '20:45',
            status: 'Finished',
        },
        {
            id: 5,
            team1: 'Arsenal',
            team2: 'Chelsea',
            logo1: 'https://crests.football-data.org/57.png',
            logo2: 'https://crests.football-data.org/61.png',
            score1: null,
            score2: null,
            date: '2026-12-20',
            time: '17:30',
            status: 'Upcoming',
        },
        {
            id: 6,
            team1: 'Borussia Dortmund',
            team2: 'Atlético Madrid',
            logo1: 'https://crests.football-data.org/4.png',
            logo2: 'https://crests.football-data.org/78.png',
            score1: 2,
            score2: 0,
            date: '2026-12-12',
            time: '21:00',
            status: 'Live',
        },
    ];

    const teams = [
        { id: 1, name: 'FC Barcelona', country: 'Spain', stadium: 'Spotify Camp Nou', founded: 1899, logo: 'https://crests.football-data.org/81.png' },
        { id: 2, name: 'Real Madrid', country: 'Spain', stadium: 'Santiago Bernabéu', founded: 1902, logo: 'https://crests.football-data.org/86.png' },
        { id: 3, name: 'Manchester City', country: 'England', stadium: 'Etihad Stadium', founded: 1880, logo: 'https://crests.football-data.org/65.png' },
        { id: 4, name: 'Liverpool', country: 'England', stadium: 'Anfield', founded: 1892, logo: 'https://crests.football-data.org/64.png' },
        { id: 5, name: 'Paris Saint-Germain', country: 'France', stadium: 'Parc des Princes', founded: 1970, logo: 'https://crests.football-data.org/524.png' },
        { id: 6, name: 'Bayern Munich', country: 'Germany', stadium: 'Allianz Arena', founded: 1900, logo: 'https://crests.football-data.org/5.png' },
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />

            <header className="mx-auto w-full max-w-6xl px-6 pt-14">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-pitch">
                    Season 2026 / 2027
                </p>
                <h1 className="mt-3 max-w-3xl font-display text-6xl font-extrabold uppercase leading-[0.9] sm:text-8xl">
                    Players, fixtures & clubs
                </h1>
                <p className="mt-5 max-w-xl text-lg text-ink/70">
                    The players of the season, this week's results and upcoming matches, and the clubs behind them.
                </p>

                <dl className="mt-10 grid grid-cols-3 border-y-2 border-ink">
                    {[
                        { label: 'Players', value: players.length },
                        { label: 'Matches', value: matches.length },
                        { label: 'Teams', value: teams.length },
                    ].map((stat, index) => (
                        <div key={stat.label} className={`py-4 ${index > 0 ? 'border-l border-ink/20 pl-6' : ''}`}>
                            <dt className="text-sm uppercase tracking-wider text-ink/60">{stat.label}</dt>
                            <dd className="font-display text-5xl font-bold leading-none">{stat.value}</dd>
                        </div>
                    ))}
                </dl>
            </header>

            <main className="mx-auto w-full max-w-6xl flex-1 space-y-20 px-6 pt-16">
                <section id="players" className="scroll-mt-20">
                    <SectionTitle number="01" title="Players" />
                    <PlayersList players={players} />
                </section>

                <section id="matches" className="scroll-mt-20">
                    <SectionTitle number="02" title="Matches" />
                    <MatchesList matches={matches} />
                </section>

                <section id="teams" className="scroll-mt-20">
                    <SectionTitle number="03" title="Teams" />
                    <Teams teams={teams} />
                </section>
            </main>

            <Footer />
        </div>
    );
}

function SectionTitle({ number, title }) {
    return (
        <div className="mb-6 flex items-baseline gap-4 border-b border-ink pb-2">
            <span className="font-display text-xl font-semibold text-ink/40">{number}</span>
            <h2 className="font-display text-4xl font-bold uppercase">{title}</h2>
        </div>
    );
}

export default App;
