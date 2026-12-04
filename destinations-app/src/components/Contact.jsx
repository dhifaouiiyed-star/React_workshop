const contacts = [
    { label: 'Address', value: 'Avenue Habib Bourguiba, Gabès, Tunisia' },
    { label: 'Phone', value: '+216 75 000 000' },
    { label: 'Email', value: 'contact@traveldestinations.tn' },
    { label: 'Opening hours', value: 'Monday to Saturday, 8:00 to 18:00' },
];

function Contact() {
    return (
        <div className="mx-auto max-w-4xl px-6 py-16">
            <h1 className="font-serif text-5xl">Contact</h1>
            <p className="mt-4 text-lg text-navy/70">Have a question about a trip? Get in touch with us.</p>

            <dl className="mt-12 border-t border-navy">
                {contacts.map((contact) => (
                    <div key={contact.label} className="grid gap-1 border-b border-navy/15 py-5 sm:grid-cols-[200px_1fr]">
                        <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-navy/60 sm:pt-1">{contact.label}</dt>
                        <dd className="font-serif text-xl">{contact.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

export default Contact;
