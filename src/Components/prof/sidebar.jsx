import React from 'react';
import { Home, BarChart, User } from 'lucide-react';
import { NavLink } from 'react-router-dom'; 

// Définition statique des éléments de navigation pour le Professeur
const sidebarItems = [
    { name: 'Tableau de bord', icon: Home, path: '/prof/dashboard' },
    { name: 'Présence', icon: BarChart, path: '/prof/presence' },
    { name: 'Profil', icon: User, path: '/prof/profil' },
];

// Composant pour un seul lien de la sidebar
const SidebarLink = ({ item }) => {
    return (
        <li key={item.name} className="mt-1">
            <NavLink
                to={item.path} 
                className={({ isActive }) => 
                    `flex items-center p-4 mx-4 my-3 rounded-xl text-sm font-semibold transition-all duration-300
                    ${isActive 
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/50 scale-105' 
                        : 'text-gray-600 hover:bg-gradient-to-r hover:from-gray-100 hover:to-indigo-50 hover:text-indigo-600 hover:scale-102'
                    }`
                }
            >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
            </NavLink>
        </li>
    );
};


// Composant Sidebar
const Sidebar = () => {
    return (
        // 🔑 CORRECTION DE LA MISE EN PAGE : fixed, w-[280px], h-screen, overflow-y-auto
        <aside className="hidden lg:block w-[280px] fixed top-0 left-0 h-screen overflow-y-auto bg-white/80 backdrop-blur-xl shadow-2xl border-r border-gray-200/50 z-50">
            <div className="p-6 border-b border-gray-100">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">PresenceApp</h1>
            </div>
            <nav className="mt-8">
                <ul>
                    {sidebarItems.map((item) => (
                        <SidebarLink 
                            key={item.name}
                            item={item}
                        />
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;