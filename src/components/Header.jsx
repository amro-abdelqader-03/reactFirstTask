
import React, { useState } from 'react';

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm">
            <nav className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <a href="/" className="text-2xl font-bold text-indigo-600">
                        Item Management
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8">
                        <a href="/" className="text-gray-700 hover:text-indigo-600 transition">
                            Home
                        </a>

                        <a href="/create" className="text-gray-700 hover:text-indigo-600 transition">
                            Create
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden text-gray-700 text-2xl"
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="lg:hidden pb-4 flex flex-col gap-3">
                        <a
                            href="/"
                            onClick={() => setMenuOpen(false)}
                            className="text-gray-700 hover:text-indigo-600 py-2"
                        >
                            Home
                        </a>

                        <a
                            href="/create"
                            onClick={() => setMenuOpen(false)}
                            className="text-gray-700 hover:text-indigo-600 py-2"
                        >
                            Create
                        </a>
                    </div>
                )}
            </nav>
        </header>
    );
}

export default Header;
