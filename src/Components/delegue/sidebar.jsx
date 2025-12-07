import React from 'react';
import { Home, BarChart, User } from 'lucide-react';
// 🔑 Importez useLocation pour lire le chemin de l'URL actuelle
import { useNavigate, useLocation } from 'react-router-dom'; 

// Définition statique des éléments de navigation
const sidebarItems = [
    // { name: 'Tableau de bord', icon: Home, path: '/delegue/dashboard' },
    { name: 'Présence', icon: BarChart, path: '/delegue/presence' },
    { name: 'Profil', icon: User, path: '/delegue/profil' },
];

// Nouveau composant isolé pour un seul lien de la sidebar
const SidebarLink = ({ item, isCurrent }) => {
    const navigate = useNavigate();
    
    const handleClick = (e) => {
        e.preventDefault(); 
        // 🔑 Navigation via React Router
        navigate(item.path);
    };
    
    return (
        <li key={item.name} className="mt-1">
            <a
                onClick={handleClick}
                href={item.path} 
                className={`flex items-center p-4 mx-4 my-3 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-300
                    ${isCurrent 
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/50 scale-105' 
                        : 'text-gray-600 hover:bg-gradient-to-r hover:from-gray-100 hover:to-indigo-50 hover:text-indigo-600 hover:scale-102'
                    }`}
            >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
            </a>
        </li>
    );
};


// Le composant Sidebar est maintenant dynamique grâce à useLocation
const Sidebar = () => {
    // 🔑 ÉTAPE CLÉ : Récupérer le chemin d'URL actuel
    const location = useLocation();

    return (
        <aside className="hidden lg:block lg:col-span-1 lg:row-span-2 bg-white/80 backdrop-blur-xl shadow-2xl border-r border-gray-200/50">
            <div className="p-6 border-b border-gray-100">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">PresenceApp</h1>
            </div>
            <nav className="mt-8">
                <ul>
                    {sidebarItems.map((item) => (
                        <SidebarLink 
                            key={item.name}
                            item={item}
                            // 🔑 CORRECTION : Comparer le chemin d'URL actuel avec le chemin de l'élément
                            // Nous utilisons location.pathname pour l'état actif, c'est la seule source de vérité.
                            isCurrent={location.pathname === item.path} 
                            // onNavigate n'est plus nécessaire et a été retiré.
                        />
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;