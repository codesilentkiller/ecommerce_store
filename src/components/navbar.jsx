import { useState } from 'react';
import { Link } from 'react-router-dom';    // 👈 import Link
import Searchbar from './searchbar.jsx';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const cartItemCount = 0; // Replace with your real cart count

    // Helper to close mobile menu
    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="bg-emerald-600 text-white shadow-md">
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-6">
                    {/* Logo */}
                    <Link to="/" className="text-xl font-bold tracking-tight hover:text-slate-100/90">
                        ShopMate
                    </Link>

                    {/* Hamburger button (visible on small screens) */}
                    <button
                        className="block rounded-md p-1 transition-colors hover:bg-emerald-700 sm:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                        >
                            {isOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>

                    {/* Desktop menu */}
                    <ul className="hidden items-center gap-4 text-sm font-medium sm:flex">
                        <li>
                            <Link to="/" className="transition-colors duration-200 hover:text-slate-100/90">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/products" className="transition-colors duration-200 hover:text-slate-100/90">
                                Products
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/cart"
                                className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-slate-100/90"
                            >
                                <span className="text-base" aria-hidden="true">🛒</span>
                                <span>Cart</span>
                                {cartItemCount > 0 && (
                                    <span className="ml-0.5 rounded-full bg-red-500 px-1.5 py-0.5 text-xs font-bold leading-none text-white">
                                        {cartItemCount}
                                    </span>
                                )}
                            </Link>
                        </li>
                        <li>
                            <Link to="/profile" className="transition-colors duration-200 hover:text-slate-100/90">
                                Profile
                            </Link>
                        </li>
                        <li>
                            <Searchbar />
                        </li>
                    </ul>
                </div>

                {/* Mobile menu */}
                {isOpen && (
                    <div className="mt-4 border-t border-emerald-500 pt-4 sm:hidden">
                        <ul className="flex flex-col items-start gap-3 text-sm font-medium">
                            <li>
                                <Link
                                    to="/"
                                    onClick={closeMenu}
                                    className="transition-colors duration-200 hover:text-slate-100/90"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/products"
                                    onClick={closeMenu}
                                    className="transition-colors duration-200 hover:text-slate-100/90"
                                >
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/cart"
                                    onClick={closeMenu}
                                    className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-slate-100/90"
                                >
                                    <span className="text-base" aria-hidden="true">🛒</span>
                                    <span>Cart</span>
                                    {cartItemCount > 0 && (
                                        <span className="ml-0.5 rounded-full bg-red-500 px-1.5 py-0.5 text-xs font-bold leading-none text-white">
                                            {cartItemCount}
                                        </span>
                                    )}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/profile"
                                    onClick={closeMenu}
                                    className="transition-colors duration-200 hover:text-slate-100/90"
                                >
                                    Profile
                                </Link>
                            </li>
                            <li className="w-full" onClick={closeMenu}>
                                <Searchbar />
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;