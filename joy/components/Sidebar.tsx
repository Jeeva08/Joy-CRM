
import React from 'react';
import type { Page } from '../types';
import {
    DashboardIcon,
    LeadsIcon,
    ContactIcon,
    DealsIcon,
    TasksIcon,
    ReportsIcon,
    AIToolIcon,
    SettingsIcon,
    LogoutIcon
} from './Icons';

interface SidebarProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
    onLogout: () => void;
}

const NavItem: React.FC<{
    icon: React.ElementType;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center space-x-3 px-4 py-3 w-full text-left rounded-lg transition-colors ${
            isActive
                ? 'bg-primary text-white'
                : 'text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-active-text'
        }`}
    >
        <Icon className="w-6 h-6" />
        <span className="font-medium">{label}</span>
    </button>
);

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, onLogout }) => {
    const navItems: { page: Page, label: string, icon: React.ElementType }[] = [
        { page: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
        { page: 'leads', label: 'Leads', icon: LeadsIcon },
        { page: 'contacts', label: 'Contacts', icon: ContactIcon },
        { page: 'deals', label: 'Deals', icon: DealsIcon },
        { page: 'tasks', label: 'Tasks', icon: TasksIcon },
        { page: 'reports', label: 'Reports', icon: ReportsIcon },
        { page: 'ai', label: 'AI Assistant', icon: AIToolIcon },
    ];

    return (
        <aside className="w-64 bg-sidebar dark:bg-dark-sidebar flex-shrink-0 flex flex-col p-4 border-r border-border dark:border-dark-border">
            <div className="text-2xl font-bold text-text-primary dark:text-dark-text-primary px-4 py-3 mb-6">
                Joy
            </div>
            <nav className="flex-grow space-y-2">
                {navItems.map(item => (
                    <NavItem
                        key={item.page}
                        icon={item.icon}
                        label={item.label}
                        isActive={activePage === item.page}
                        onClick={() => setActivePage(item.page)}
                    />
                ))}
            </nav>
            <div className="space-y-2">
                 <NavItem
                    icon={SettingsIcon}
                    label="Settings"
                    isActive={activePage === 'settings'}
                    onClick={() => setActivePage('settings')}
                />
                 <NavItem
                    icon={LogoutIcon}
                    label="Logout"
                    isActive={false}
                    onClick={onLogout}
                />
            </div>
        </aside>
    );
};

export default Sidebar;