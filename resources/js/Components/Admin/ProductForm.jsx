import { useState } from 'react';

export default function ProductForm({ data, setData, errors, categories, imagePreview, onImageChange }) {
    const [stocks, setStocks] = useState(data.stocks ?? []);

    const updateStock = (index, field, value) => {
        const updated = [...stocks];
        updated[index] = { ...updated[index], [field]: value };
        setStocks(updated);
        setData('stocks', updated);
    };

    const addStock = () => {
        const updated = [...stocks, { size: '', color: '', quantity: 0, alert_threshold: 5 }];
        setStocks(updated);
        setData('stocks', updated);
    };

    const removeStock = (index) => {
        const updated = stocks.filter((_, i) => i !== index);
        setStocks(updated);
        setData('stocks', updated);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Colonne principale */}
            <div className="lg:col-span-2 space-y-6">
                {/* Infos de base */}
                <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
                    <h2 className="font-bold text-ink">Informations générales</h2>

                    <div>
                        <label className="block text-sm font-medium text-ink mb-1">Nom du produit *</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                            placeholder="Ex : Robe d'été florale"
                        />
                        {errors.name && <p className="text-promo text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-ink mb-1">Description</label>
                        <textarea
                            value={data.description ?? ''}
                            onChange={(e) => setData('description', e.target.value)}
                            rows={4}
                            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                            placeholder="Description détaillée du produit…"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-ink mb-1">Catégorie *</label>
                        <select
                            value={data.category_id ?? ''}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        >
                            <option value="">Sélectionner une catégorie</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                        {errors.category_id && <p className="text-promo text-xs mt-1">{errors.category_id}</p>}
                    </div>
                </div>

                {/* Prix */}
                <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
                    <h2 className="font-bold text-ink">Prix</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-ink mb-1">Prix de vente (€) *</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.price ?? ''}
                                onChange={(e) => setData('price', e.target.value)}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                placeholder="49.99"
                            />
                            {errors.price && <p className="text-promo text-xs mt-1">{errors.price}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-ink mb-1">Prix barré (€)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.original_price ?? ''}
                                onChange={(e) => setData('original_price', e.target.value || null)}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                placeholder="70.00"
                            />
                        </div>
                    </div>
                </div>

                {/* Stocks */}
                <div className="bg-white rounded-2xl border border-border p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold text-ink">Déclinaisons & stock</h2>
                        <button
                            type="button"
                            onClick={addStock}
                            className="text-sm text-brand-500 hover:text-brand-600 font-semibold flex items-center gap-1"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Ajouter
                        </button>
                    </div>

                    {stocks.length === 0 ? (
                        <p className="text-sm text-ink-muted text-center py-4">
                            Aucune déclinaison. Cliquez sur "Ajouter" pour créer taille / couleur / stock.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {stocks.map((stock, i) => (
                                <div key={i} className="grid grid-cols-5 gap-2 items-center">
                                    <input
                                        type="text"
                                        placeholder="Taille"
                                        value={stock.size ?? ''}
                                        onChange={(e) => updateStock(i, 'size', e.target.value)}
                                        className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Couleur"
                                        value={stock.color ?? ''}
                                        onChange={(e) => updateStock(i, 'color', e.target.value)}
                                        className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    />
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="Qté"
                                        value={stock.quantity}
                                        onChange={(e) => updateStock(i, 'quantity', parseInt(e.target.value) || 0)}
                                        className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    />
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="Seuil"
                                        value={stock.alert_threshold}
                                        onChange={(e) => updateStock(i, 'alert_threshold', parseInt(e.target.value) || 0)}
                                        className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeStock(i)}
                                        className="p-2 text-ink-muted hover:text-promo transition-colors justify-self-center"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                            <p className="text-xs text-ink-muted mt-2">
                                Taille / Couleur / Quantité / Seuil d'alerte
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Colonne droite */}
            <div className="space-y-6">
                {/* Image */}
                <div className="bg-white rounded-2xl border border-border p-6">
                    <h2 className="font-bold text-ink mb-4">Image du produit</h2>
                    <div
                        className="border-2 border-dashed border-border rounded-xl aspect-square flex items-center justify-center overflow-hidden cursor-pointer hover:border-brand-400 transition-colors"
                        onClick={() => document.getElementById('image-input').click()}
                    >
                        {imagePreview ? (
                            <img src={imagePreview} alt="Aperçu" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-center text-ink-muted p-4">
                                <svg className="w-10 h-10 mx-auto mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p className="text-xs">Cliquez pour sélectionner</p>
                                <p className="text-xs opacity-60 mt-1">JPG, PNG — max 2 Mo</p>
                            </div>
                        )}
                    </div>
                    <input
                        id="image-input"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={onImageChange}
                    />
                    {errors.image && <p className="text-promo text-xs mt-1">{errors.image}</p>}
                </div>

                {/* Badge & statut */}
                <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
                    <h2 className="font-bold text-ink">Paramètres</h2>

                    <div>
                        <label className="block text-sm font-medium text-ink mb-1">Badge</label>
                        <select
                            value={data.badge ?? 'none'}
                            onChange={(e) => setData('badge', e.target.value)}
                            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        >
                            <option value="none">Aucun</option>
                            <option value="new">Nouveau</option>
                            <option value="promo">Promo</option>
                        </select>
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={data.is_active ?? true}
                            onChange={(e) => setData('is_active', e.target.checked)}
                            className="w-4 h-4 text-brand-500 rounded border-border"
                        />
                        <span className="text-sm font-medium text-ink">Produit actif (visible en boutique)</span>
                    </label>
                </div>
            </div>
        </div>
    );
}
