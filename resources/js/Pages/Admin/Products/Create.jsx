import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout  from '../../../Components/Admin/Layout';
import ProductForm  from '../../../Components/Admin/ProductForm';

export default function ProductCreate({ categories }) {
    const [imagePreview, setImagePreview] = useState(null);

    const { data, setData, post, processing, errors } = useForm({
        category_id:    '',
        name:           '',
        description:    '',
        price:          '',
        original_price: '',
        badge:          'none',
        is_active:      true,
        image:          null,
        stocks:         [],
    });

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setData('image', file);
        setImagePreview(URL.createObjectURL(file));
    };

    const submit = (e) => {
        e.preventDefault();
        post('/admin/products', { forceFormData: true });
    };

    return (
        <AdminLayout title="Nouveau produit">
            <div className="flex items-center justify-between mb-6">
                <a href="/admin/products" className="text-sm text-ink-muted hover:text-ink flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Retour à la liste
                </a>
            </div>

            <form onSubmit={submit}>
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
                        {processing ? 'Création…' : 'Créer le produit'}
                    </button>
                    <a href="/admin/products" className="text-sm text-ink-muted hover:text-ink">
                        Annuler
                    </a>
                </div>
            </form>
        </AdminLayout>
    );
}
