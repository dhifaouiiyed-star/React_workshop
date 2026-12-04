function UserCard({ name, email, phone, city, company }) {
    return (
        <li className="grid gap-1 border-b border-neutral-200 py-4 text-sm md:grid-cols-[1.4fr_1.4fr_1.2fr_1fr] md:items-center md:gap-4">
            <div>
                <p className="text-base font-semibold">{name}</p>
                <p className="text-neutral-500">{company}</p>
            </div>
            <a href={`mailto:${email}`} className="truncate text-teal-ink hover:underline">
                {email}
            </a>
            <span className="tabular-nums text-neutral-700">{phone}</span>
            <span className="text-neutral-700">{city}</span>
        </li>
    );
}

export default UserCard;
