import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Components/Admin/Layout';
import ProductForm from '../../../Components/Admin/ProductForm';

export default function ProductEdit({ product, categories }) {
    const [imagePreview, setImagePreview] = useState(product.image ?? null);

    const { data, setData, post, processing, errors } = useForm({
        _method:        'PUT',
        category_id:    product.category_id,
        name:           product.name,
        description:    product.description ?? '',
        price:          product.price,
        original_price: product.original_price ?? '',
        badge:          product.badge,
        is_active:      product.is_active,
        image:          null,
        stocks:         product.stocks ?? [],
    });

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setData('image', file);
        setImagePreview(URL.createObjectURL(file));
    };

    const submit = (e) => {
        e.preventDefault();
        post(`/admin/products/${product.id}`, { forceFormData: true });
    };

    return (
        <AdminLayout title={`Modifier — ${product.name}`}>
            <div className="flex items-center justify-between mb-6">
                <a href="/admin/products" className="text-sm text-ink-muted hover:text-ink flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Retour à la liste
                </a>
            </div>

            <form onSubmit={submit}>
                <input type="hidden" name="_method" value="PUT" />
                <ProductForm
                    data={data}
                    setData={setData}
                    errors={errors}
                    categories={categories}
                    imagePreview={imagePreview}
                    onImageChange={handleImage}
                />

                <div className="mt-8 flex items-center gap-4">
                    <button
                        type="submit"
                        disabled={processing}
                        className="btn-primary disabled:opacity-60"
                    >
                        {processing ? 'Sauvegarde…' : 'Sauvegarder les modifications'}
                    </button>
                    <a href="/admin/products" className="text-sm text-ink-muted hover:text-ink">
                        Annuler
                    </a>
                </div>
            </form>
        </AdminLayout>
    );
}
