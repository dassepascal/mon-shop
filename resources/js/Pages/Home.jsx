import { usePage } from '@inertiajs/react';
import Navbar        from '../Components/Navbar';
import Hero          from '../Components/Hero';
import TrustBar      from '../Components/TrustBar';
import Categories    from '../Components/Categories';
import ProductGrid   from '../Components/ProductGrid';
import PromoBanner   from '../Components/PromoBanner';
import Brands        from '../Components/Brands';
import Testimonials  from '../Components/Testimonials';
import Newsletter    from '../Components/Newsletter';
import Footer        from '../Components/Footer';

export default function Home({ categories, featuredProducts, newProducts, brands }) {
    const { flash } = usePage().props;

    return (
        <>
            <Navbar />

            {/* Toast panier */}
            {flash?.cart_success && (
                <div className="fixed bottom-6 right-6 z-50 bg-success text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce-once">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium">{flash.cart_success}</span>
                </div>
            )}

            <main>
                <Hero />
                <TrustBar />
                <Categories categories={categories} />

                <section id="boutique">
                    <ProductGrid
                        id="featured"
                        title="Sélection vedette"
                        products={featuredProducts}
                        bg="bg-white"
                    />
                </section>

                <PromoBanner />

                <ProductGrid
                    id="nouveautes"
                    title="Nouveautés"
                    products={newProducts}
                    bg="bg-surface"
                />

                <Brands brands={brands} />
                <Testimonials />
                <Newsletter />
            </main>

            <Footer />
        </>
    );
}
