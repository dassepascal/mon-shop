import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AdminLayout from '../../../Components/Admin/Layout';

const COLORS = [
    { value: 'from-pink-100 to-purple-100',   label: 'Rose / Violet' },
    { value: 'from-blue-100 to-indigo-100',    label: 'Bleu / Indigo' },
    { value: 'from-yellow-100 to-orange-100',  label: 'Jaune / Orange' },
    { value: 'from-green-100 to-teal-100',     label: 'Vert / Teal' },
    { value: 'from-red-100 to-pink-100',       label: 'Rouge / Rose' },
    { value: 'from-brand-50 to-purple-100',    label: 'Violet (défaut)' },
];

function CategoryRow({ category }) {
    const [editing, setEditing] = useState(false);
    const { data, setData, put, processing, errors } = useForm({
        name:        category.name,
        description: category.description ?? '',
        color:       category.color,
        is_active:   category.is_active,
    });

    const save = () => put(`/admin/categories/${category.id}`, { onSuccess: () => setEditing(false) });

    const destroy = () => {
        if (confirm(`Supprimer "${category.name}" ?`)) {
            router.delete(`/admin/categories/${category.id}`);
        }
    };

    return (
        <tr className="hover:bg-surface/50 transition-colors">
            <td className="px-6 py-4">
                {editing ? (
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="border border-border rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-40"
                    />
                ) : (
                    <span className="font-medium text-ink text-sm">{category.name}</span>
                )}
                {errors.name && <p className="text-promo text-xs mt-1">{errors.name}</p>}
            </td>
            <td className="px-6 py-4 text-sm text-ink-muted">{category.products_count}</td>
            <td className="px-6 py-4">
                {editing ? (
                    <select
                        value={data.color}
                        onChange={(e) => setData('color', e.target.value)}
                        className="border border-border rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                        {COLORS.map((c) => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                    </select>
                ) : (
                    <div className={`inline-block w-8 h-8 rounded-lg bg-gradient-to-br ${category.color}`} />
                )}
            </td>
            <td className="px-6 py-4">
                {editing ? (
                    <input
                        type="checkbox"
                        checked={data.is_active}
                        onChange={(e) => setData('is_active', e.target.checked)}
                        className="w-4 h-4 text-brand-500 rounded"
                    />
                ) : (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        category.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                        {category.is_active ? 'Active' : 'Inactive'}
                    </span>
                )}
            </td>
            <td className="px-6 py-4">
                {editing ? (
                    <div className="flex items-center gap-2">
                        <button onClick={save} disabled={processing} className="text-sm font-semibold text-brand-500 hover:text-brand-600 disabled:opacity-60">
                            {processing ? '…' : 'Sauver'}
                        </button>
                        <button onClick={() => setEditing(false)} className="text-sm text-ink-muted hover:text-ink">Annuler</button>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <button onClick={() => setEditing(true)} className="text-sm font-medium text-brand-500 hover:text-brand-600">
                            Modifier
                        </button>
                        <button
                            onClick={destroy}
                            disabled={category.products_count > 0}
                            className="text-sm font-medium text-promo hover:text-promo-dark disabled:opacity-30 disabled:cursor-not-allowed"
                            title={category.products_count > 0 ? 'Impossible : contient des produits' : ''}
                        >
                            Supprimer
                        </button>
                    </div>
                )}
            </td>
        </tr>
    );
}

export default function CategoriesIndex({ categories }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name:      '',
        color:     COLORS[0].value,
        is_active: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/categories', { onSuccess: () => reset() });
    };

    return (
        <AdminLayout title="Catégories">
            {/* Formulaire ajout */}
            <div className="bg-white rounded-2xl border border-border p-6 mb-6">
                <h2 className="font-bold text-ink mb-4">Nouvelle catégorie</h2>
                <form onSubmit={submit} className="flex flex-wrap gap-3 items-end">
                    <div>
                        <label className="block text-xs font-medium text-ink-muted mb-1">Nom *</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Ex : Sport"
                            className="border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        {errors.name && <p className="text-promo text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-ink-muted mb-1">Couleur</label>
                        <select
                            value={data.color}
                            onChange={(e) => setData('color', e.target.value)}
                            className="border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        >
                            {COLORS.map((c) => (
                                <option key={c.value} value={c.value}>{c.label}</option>
                            ))}
                        </select>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer pb-2.5">
                        <input
                            type="checkbox"
                            checked={data.is_active}
                            onChange={(e) => setData('is_active', e.target.checked)}
                            className="w-4 h-4 text-brand-500 rounded"
                        />
                        <span className="text-sm text-ink">Active</span>
                    </label>
                    <button type="submit" disabled={processing} className="btn-primary disabled:opacity-60">
                        {processing ? 'Création…' : 'Créer'}
                    </button>
                </form>
            </div>

            {/* Tableau */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
                {categories.length === 0 ? (
                    <div className="px-6 py-16 text-center text-ink-muted text-sm">Aucune catégorie.</div>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs text-ink-muted uppercase tracking-wider bg-surface">
                                <th className="px-6 py-3">Nom</th>
                                <th className="px-6 py-3">Produits</th>
                                <th className="px-6 py-3">Couleur</th>
                                <th className="px-6 py-3">Statut</th>
                                <th className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {categories.map((cat) => (
                                <CategoryRow key={cat.id} category={cat} />
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </AdminLayout>
    );
}
