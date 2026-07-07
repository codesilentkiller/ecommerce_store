import { useEffect, useRef } from 'react';
import AddToCartButton from '../components/addtocart.jsx';

// src/data/products.js
 const products = [
    // 1. Electronics
    {
        id: 1,
        title: 'Wireless Noise-Cancelling Headphones',
        category: 'Electronics',
        price: '$249.00',
        image: 'https://picsum.photos/seed/elec1/400/500',
    },
    {
        id: 2,
        title: 'Smartphone 6.5" 128GB',
        category: 'Electronics',
        price: '$699.00',
        image: 'https://picsum.photos/seed/elec2/400/500',
    },
    {
        id: 3,
        title: 'Bluetooth Portable Speaker',
        category: 'Electronics',
        price: '$89.00',
        image: 'https://picsum.photos/seed/elec3/400/500',
    },
    {
        id: 4,
        title: '4K Action Camera',
        category: 'Electronics',
        price: '$199.00',
        image: 'https://picsum.photos/seed/elec4/400/500',
    },
    {
        id: 5,
        title: 'Smart Fitness Tracker',
        category: 'Electronics',
        price: '$129.00',
        image: 'https://picsum.photos/seed/elec5/400/500',
    },
    {
        id: 6,
        title: 'Wireless Charging Pad',
        category: 'Electronics',
        price: '$39.00',
        image: 'https://picsum.photos/seed/elec6/400/500',
    },

    // 2. Clothing
    {
        id: 7,
        title: 'Classic Cotton T-Shirt',
        category: 'Clothing',
        price: '$29.00',
        image: 'https://picsum.photos/seed/cloth1/400/500',
    },
    {
        id: 8,
        title: 'Slim Fit Jeans',
        category: 'Clothing',
        price: '$59.00',
        image: 'https://picsum.photos/seed/cloth2/400/500',
    },
    {
        id: 9,
        title: 'Wool Blend Overcoat',
        category: 'Clothing',
        price: '$189.00',
        image: 'https://picsum.photos/seed/cloth3/400/500',
    },
    {
        id: 10,
        title: 'Running Sneakers',
        category: 'Clothing',
        price: '$79.00',
        image: 'https://picsum.photos/seed/cloth4/400/500',
    },
    {
        id: 11,
        title: 'Leather Belt',
        category: 'Clothing',
        price: '$39.00',
        image: 'https://picsum.photos/seed/cloth5/400/500',
    },
    {
        id: 12,
        title: 'Cashmere Scarf',
        category: 'Clothing',
        price: '$89.00',
        image: 'https://picsum.photos/seed/cloth6/400/500',
    },

    // 3. Home & Kitchen
    {
        id: 13,
        title: 'Stainless Steel Cookware Set',
        category: 'Home & Kitchen',
        price: '$149.00',
        image: 'https://picsum.photos/seed/home1/400/500',
    },
    {
        id: 14,
        title: 'Ceramic Dinner Plate Set',
        category: 'Home & Kitchen',
        price: '$79.00',
        image: 'https://picsum.photos/seed/home2/400/500',
    },
    {
        id: 15,
        title: 'Non-Stick Frying Pan',
        category: 'Home & Kitchen',
        price: '$39.00',
        image: 'https://picsum.photos/seed/home3/400/500',
    },
    {
        id: 16,
        title: 'Glass Storage Containers',
        category: 'Home & Kitchen',
        price: '$49.00',
        image: 'https://picsum.photos/seed/home4/400/500',
    },
    {
        id: 17,
        title: 'Bamboo Cutting Board',
        category: 'Home & Kitchen',
        price: '$34.00',
        image: 'https://picsum.photos/seed/home5/400/500',
    },
    {
        id: 18,
        title: 'Coffee Maker 12-Cup',
        category: 'Home & Kitchen',
        price: '$89.00',
        image: 'https://picsum.photos/seed/home6/400/500',
    },

    // 4. Books
    {
        id: 19,
        title: 'The Art of Minimalism',
        category: 'Books',
        price: '$24.99',
        image: 'https://picsum.photos/seed/book1/400/500',
    },
    {
        id: 20,
        title: 'The Science of Cooking',
        category: 'Books',
        price: '$29.99',
        image: 'https://picsum.photos/seed/book2/400/500',
    },
    {
        id: 21,
        title: 'Introduction to AI',
        category: 'Books',
        price: '$34.99',
        image: 'https://picsum.photos/seed/book3/400/500',
    },
    {
        id: 22,
        title: 'Mindfulness for Beginners',
        category: 'Books',
        price: '$19.99',
        image: 'https://picsum.photos/seed/book4/400/500',
    },
    {
        id: 23,
        title: 'Travel Photography Guide',
        category: 'Books',
        price: '$27.99',
        image: 'https://picsum.photos/seed/book5/400/500',
    },
    {
        id: 24,
        title: 'The History of Art',
        category: 'Books',
        price: '$39.99',
        image: 'https://picsum.photos/seed/book6/400/500',
    },

    // 5. Beauty
    {
        id: 25,
        title: 'Hydrating Face Serum',
        category: 'Beauty',
        price: '$45.00',
        image: 'https://picsum.photos/seed/beauty1/400/500',
    },
    {
        id: 26,
        title: 'Organic Lip Balm Set',
        category: 'Beauty',
        price: '$18.00',
        image: 'https://picsum.photos/seed/beauty2/400/500',
    },
    {
        id: 27,
        title: 'Volumizing Mascara',
        category: 'Beauty',
        price: '$22.00',
        image: 'https://picsum.photos/seed/beauty3/400/500',
    },
    {
        id: 28,
        title: 'Daily Moisturizer SPF 30',
        category: 'Beauty',
        price: '$32.00',
        image: 'https://picsum.photos/seed/beauty4/400/500',
    },
    {
        id: 29,
        title: 'Nail Polish Gift Set',
        category: 'Beauty',
        price: '$28.00',
        image: 'https://picsum.photos/seed/beauty5/400/500',
    },
    {
        id: 30,
        title: 'Aromatherapy Essential Oils',
        category: 'Beauty',
        price: '$35.00',
        image: 'https://picsum.photos/seed/beauty6/400/500',
    },
];

const ProductsSection = () => {
    const sectionRef = useRef(null);

    // Group products by category
    const groupedProducts = products.reduce((acc, product) => {
        if (!acc[product.category]) {
            acc[product.category] = [];
        }
        acc[product.category].push(product);
        return acc;
    }, {});

    // Convert to array and take first 3 per category
    const categories = Object.entries(groupedProducts).map(([category, items]) => ({
        category,
        items: items.slice(0, 3), // only 3 products per category
    }));

    // Reveal-on-scroll effect
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const elements = sectionRef.current?.querySelectorAll('.reveal-up');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="px-4 sm:px-6 md:px-8 py-16 md:py-20">
            <div className="max-w-7xl mx-auto">
                {/* Global Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-emerald-600 block mb-2">
                            Curated Selection
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                            Shop by Category
                        </h2>
                    </div>
                    <a
                        href="/products"
                        className="hidden md:inline-block text-sm font-semibold tracking-widest border-b-2 border-emerald-600 pb-1 hover:opacity-70 transition-opacity"
                    >
                        VIEW ALL COLLECTIONS
                    </a>
                </div>

                {/* Category Sections */}
                {categories.map(({ category, items }) => (
                    <div key={category} className="mb-16 last:mb-0">
                        {/* Category Header */}
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                                {category}
                            </h3>
                            <a
                                href={`/products?category=${encodeURIComponent(category)}`}
                                className="text-sm font-semibold text-emerald-600 hover:underline"
                            >
                                View All →
                            </a>
                        </div>

                        {/* Products Grid – 3 per row on desktop, 1 on mobile */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                            {items.map((product, index) => (
                                <div
                                    key={product.id}
                                    className="reveal-up group"
                                    style={{ transitionDelay: `${index * 100}ms` }}
                                >
                                    <div className="aspect-[4/5] bg-gray-100 overflow-hidden rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-300">
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="mt-4 flex justify-between items-start">
                                        <div>
                                            <h4 className="text-lg font-semibold text-gray-900 group-hover:underline decoration-2 underline-offset-4">
                                                {product.title}
                                            </h4>
                                            <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                                {product.category}
                                            </span>
                                        </div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            {product.price}
                                        </p>
                                    </div>
                                    <div className="mt-3">
                                        <AddToCartButton />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Mobile "View All" */}
                <div className="mt-12 text-center md:hidden">
                    <a
                        href="/products"
                        className="inline-block border border-emerald-600 text-emerald-600 px-6 py-3 text-sm font-semibold tracking-widest hover:bg-emerald-600 hover:text-white transition-colors duration-300"
                    >
                        VIEW ALL COLLECTIONS
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ProductsSection;