// Shared form fields used by AddGame and EditGame
const inputClass =
    'mt-1 w-full border border-ink bg-white px-3 py-2 text-sm outline-none placeholder:text-ink/30 focus:outline-2 focus:outline-offset-0 focus:outline-signal';

function Field({ label, children }) {
    return (
        <label className="block">
            <span className="font-mono text-xs uppercase text-ink/60">{label}</span>
            {children}
        </label>
    );
}

function GameForm({ values, onChange, onSubmit, submitLabel, children }) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <Field label="Title">
                <input name="title" value={values.title} onChange={onChange} required className={inputClass} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
                <Field label="Genre">
                    <input name="genre" value={values.genre} onChange={onChange} placeholder="Action" required className={inputClass} />
                </Field>
                <Field label="Platform">
                    <input name="platform" value={values.platform} onChange={onChange} placeholder="PS5" required className={inputClass} />
                </Field>
            </div>
            <Field label="Price (DT)">
                <input name="price" type="number" min="0" step="0.01" value={values.price} onChange={onChange} required className={inputClass} />
            </Field>
            <Field label="Image">
                <input name="image" value={values.image} onChange={onChange} placeholder="https://... or /images/game.jpg" required className={inputClass} />
            </Field>

            <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-1 bg-ink py-2.5 text-sm font-medium text-bone transition hover:bg-signal">
                    {submitLabel}
                </button>
                {children}
            </div>
        </form>
    );
}

export default GameForm;
