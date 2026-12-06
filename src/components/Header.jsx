
import React, { useState } from 'react';

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm">
            <nav className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center h-20">

                 
                    <a href="/" className="text-2xl font-bold text-indigo-600">
                        Account Management
                    </a>

               
                    <div className="hidden lg:flex items-center gap-8">
                        <a href="/" className="text-gray-700 hover:text-indigo-600 transition">
                            Home
                        </a>

                        <a href="/create" className="text-gray-700 hover:text-indigo-600 transition">
                            Create
                        </a>
                    </div>

                   
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden text-gray-700 text-2xl"
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>
                </div>

            </nav>
        </header>
    );
}

export default Header;
