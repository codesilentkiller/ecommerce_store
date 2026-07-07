import products from "../data/products.js";   // default import (matches export default)

const Products = () => {
    // Group products by category
    const grouped = products.reduce((acc, product) => {
        if (!acc[product.category]) acc[product.category] = [];
        acc[product.category].push(product);
        return acc;
    }, {});

    const categories = Object.entries(grouped);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">All Products</h1>

            {categories.length === 0 ? (
                <p className="text-gray-500">No products found.</p>
            ) : (
                categories.map(([category, items]) => (
                    <div key={category} className="mb-12 last:mb-0">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            {category}
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {items.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
                                >
                                    <div className="aspect-[4/5] bg-gray-100 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                            onError={(e) => {
                                                e.target.src = `https://placehold.co/400x500/E0E0E0/333333?text=${encodeURIComponent(product.title)}`;
                                            }}
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                                            {product.title}
                                        </h3>
                                        <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                            {product.category}
                                        </span>
                                        <p className="text-sm font-bold text-emerald-600 mt-2">
                                            {product.price}   {/* price is already a string with $ */}
                                        </p>
                                        <button className="w-full mt-3 bg-emerald-600 text-white py-2 px-4 text-sm font-semibold rounded hover:bg-emerald-700 transition-colors duration-300 shadow-sm">
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Products;