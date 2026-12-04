const goals = [
    { title: 'Discover', text: 'Browse a selection of travel destinations with photos, descriptions and prices.' },
    { title: 'Search and filter', text: 'Find a destination quickly by its title and filter the results by rating.' },
    { title: 'Share', text: 'Add your own favourite destinations to the list.' },
    { title: 'Plan', text: 'Check the details of each trip: country, flight duration, airline and best season.' },
];

function About() {
    return (
        <div className="mx-auto max-w-4xl px-6 py-16">
            <h1 className="font-serif text-5xl">About</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/80">
                Travel Destinations is a React application that helps travelers find inspiration for their next trip.
                It was built with React, React Router DOM and Tailwind CSS.
            </p>

            <h2 className="mt-14 border-b border-navy pb-2 text-xs font-semibold uppercase tracking-[0.2em]">
                Our objectives
            </h2>
            <ol>
                {goals.map((goal, index) => (
                    <li key={goal.title} className="grid grid-cols-[48px_1fr] gap-4 border-b border-navy/15 py-6">
                        <span className="font-serif text-2xl text-rust">{String(index + 1).padStart(2, '0')}</span>
                        <div>
                            <h3 className="font-serif text-xl">{goal.title}</h3>
                            <p className="mt-1 text-navy/70">{goal.text}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default About;
