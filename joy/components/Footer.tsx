
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="flex-shrink-0 h-12 bg-sidebar flex items-center justify-between px-6">
            <p className="text-sm text-sidebar-text">&copy; {new Date().getFullYear()} Joy. All rights reserved.</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sidebar-text hover:text-sidebar-active-text">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
            </button>
        </footer>
    );
};

export default Footer;