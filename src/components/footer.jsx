// components/Footer.jsx
const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 py-12 px-4 sm:px-6 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Main footer grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <h2 className="text-xl font-bold text-emerald-700 tracking-tight mb-4">ShopMate</h2>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Redefining modern e‑commerce through curated quality and conscious craftsmanship.
                        </p>
                    </div>

                    {/* Shop links */}
                    <div>
                        <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-4">
                            Shop
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="/new-arrivals" className="hover:text-emerald-600 transition-colors">New Arrivals</a></li>
                            <li><a href="/best-sellers" className="hover:text-emerald-600 transition-colors">Best Sellers</a></li>
                            <li><a href="/collections" className="hover:text-emerald-600 transition-colors">Collections</a></li>
                            <li><a href="/archive" className="hover:text-emerald-600 transition-colors">Archive</a></li>
                        </ul>
                    </div>

                    {/* Support links */}
                    <div>
                        <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-4">
                            Support
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="/shipping" className="hover:text-emerald-600 transition-colors">Shipping &amp; Returns</a></li>
                            <li><a href="/contact" className="hover:text-emerald-600 transition-colors">Contact Us</a></li>
                            <li><a href="/faq" className="hover:text-emerald-600 transition-colors">FAQ</a></li>
                            <li><a href="/size-guide" className="hover:text-emerald-600 transition-colors">Size Guide</a></li>
                        </ul>
                    </div>

                    {/* Connect / social */}
                    <div>
                        <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-4">
                            Connect
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-emerald-600 transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-emerald-600 transition-colors">Pinterest</a></li>
                            <li><a href="#" className="hover:text-emerald-600 transition-colors">Twitter</a></li>
                            <li><a href="/journal" className="hover:text-emerald-600 transition-colors">Journal</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-200 text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} ShopMate. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="/privacy" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
                        <a href="/terms" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;