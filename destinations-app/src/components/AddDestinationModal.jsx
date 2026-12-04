import { useState } from 'react';
import StarRating from './StarRating';

const emptyForm = {
    title: '',
    description: '',
    image: '',
    price: '',
    rating: 3,
    country: '',
    flightDuration: '',
    airline: '',
    bestSeason: '',
};

const inputClass =
    'mt-1 w-full border border-navy/25 bg-white px-3 py-2 text-sm outline-none focus:border-navy';

function Field({ label, children }) {
    return (
        <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-navy/60">{label}</span>
            {children}
        </label>
    );
}

function AddDestinationModal({ show, onClose, onAdd }) {
    const [form, setForm] = useState(emptyForm);

    if (!show) return null;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({ ...form, id: Math.random(), price: Number(form.price) });
        setForm(emptyForm);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4" onClick={onClose}>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-destination-title"
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto bg-ivory shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-navy/15 px-6 py-4">
                    <h2 id="add-destination-title" className="font-serif text-2xl">
                        New destination
                    </h2>
                    <button onClick={onClose} className="text-sm font-semibold uppercase tracking-wider text-navy/60 hover:text-navy">
                        Close
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
                    <Field label="Title">
                        <input name="title" value={form.title} onChange={handleChange} required className={inputClass} />
                    </Field>

                    <Field label="Description">
                        <textarea name="description" value={form.description} onChange={handleChange} rows={3} required className={inputClass} />
                    </Field>

                    <Field label="Image URL">
                        <input name="image" type="url" value={form.image} onChange={handleChange} required className={inputClass} />
                    </Field>

                    <div className="grid grid-cols-2 gap-4">
                        <Field label="Price (DT)">
                            <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required className={inputClass} />
                        </Field>
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-navy/60">Rating</span>
                            <div className="mt-2">
                                <StarRating value={form.rating} onChange={(rating) => setForm({ ...form, rating })} size="h-6 w-6" />
                            </div>
                        </div>
                        <Field label="Country">
                            <input name="country" value={form.country} onChange={handleChange} required className={inputClass} />
                        </Field>
                        <Field label="Flight duration">
                            <input name="flightDuration" value={form.flightDuration} onChange={handleChange} placeholder="3h 20min" required className={inputClass} />
                        </Field>
                        <Field label="Airline">
                            <input name="airline" value={form.airline} onChange={handleChange} required className={inputClass} />
                        </Field>
                        <Field label="Best season">
                            <input name="bestSeason" value={form.bestSeason} onChange={handleChange} placeholder="May – September" required className={inputClass} />
                        </Field>
                    </div>

                    <div className="flex justify-end gap-3 border-t border-navy/15 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold uppercase tracking-wider text-navy/60 hover:text-navy">
                            Cancel
                        </button>
                        <button type="submit" className="bg-navy px-5 py-2 text-sm font-semibold uppercase tracking-wider text-ivory hover:bg-rust">
                            Add destination
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddDestinationModal;
