import React, { useState } from 'react';
import { SearchIcon, NotificationIcon, ChevronDownIcon } from './Icons';

interface HeaderProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, setSearchQuery }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    return (
        <header className="flex-shrink-0 h-16 bg-card dark:bg-dark-card border-b border-border dark:border-dark-border flex items-center justify-between px-6">
            <div className="flex items-center w-full max-w-md">
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search for leads, contacts, tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full bg-gray-50 dark:bg-dark-background border border-border dark:border-dark-border rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border">
                    <NotificationIcon className="h-6 w-6 text-text-secondary dark:text-dark-text-secondary" />
                </button>
                <div className="relative">
                    <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center space-x-2">
                        <img
                            src="https://i.pravatar.cc/40?u=priya"
                            alt="User"
                            className="w-9 h-9 rounded-full"
                        />
                        <div className="text-left hidden md:block">
                            <p className="text-sm font-semibold text-text-primary dark:text-dark-text-primary">Priya Sharma</p>
                            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">Freelancer</p>
                        </div>
                        <ChevronDownIcon className="h-4 w-4 text-text-secondary dark:text-dark-text-secondary" />
                    </button>
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-card dark:bg-dark-card rounded-md shadow-lg py-1 border border-border dark:border-dark-border z-10">
                            <a href="#" className="block px-4 py-2 text-sm text-text-primary dark:text-dark-text-primary hover:bg-gray-100 dark:hover:bg-dark-border">Profile</a>
                            <a href="#" className="block px-4 py-2 text-sm text-text-primary dark:text-dark-text-primary hover:bg-gray-100 dark:hover:bg-dark-border">Settings</a>
                            <a href="#" className="block px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-dark-border">Logout</a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
