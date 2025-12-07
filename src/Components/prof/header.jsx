import React, { useState, useMemo } from 'react';
import { LogOut, X, AlertTriangle } from 'lucide-react';
// Importation de useLocation pour lire l'URL
import { useNavigate, useLocation } from 'react-router-dom'; 

// **********************************************
// Composant de la Modale de Confirmation (Inchangé)
// **********************************************

const LogoutModal = ({ isOpen, onClose, onConfirmLogout }) => {
    if (!isOpen) return null;

    return (
        // Overlay (Fonds sombre)
        <div className="fixed inset-0 bg-gray-900 bg-opacity-70 z-50 flex items-center justify-center transition-opacity duration-300">
            
            {/* Boîte de dialogue de la Modale */}
            <div 
                className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm m-4 transform transition-all duration-300 scale-100"
                onClick={(e) => e.stopPropagation()} 
            >
                {/* En-tête de la Modale */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                        <AlertTriangle className="w-6 h-6 text-red-500 mr-3" />
                        <h3 className="text-xl font-bold text-gray-800">Confirmation de déconnexion</h3>
                    </div>
                    <button 
                        onClick={onClose} 
                        className="text-gray-400 hover:text-gray-600 transition"
                        aria-label="Fermer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Contenu */}
                <p className="text-gray-600 mb-6 border-t pt-4">
                    Êtes-vous certain de vouloir vous déconnecter de votre compte Luciano ?
                    Toutes les sessions actives seront terminées.
                </p>

                {/* Boutons d'Action */}
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                    >
                        Annuler
                    </button>
                    <button
                        onClick={onConfirmLogout}
                        className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition shadow-md shadow-red-500/30"
                    >
                        Me déconnecter
                    </button>
                </div>
            </div>
        </div>
    );
};


// **********************************************
// Composant Header principal (avec logique dynamique)
// **********************************************

// Mappage des chemins d'URL aux titres d'en-tête
const PATH_TO_HEADER_NAME = {
    '/prof/dashboard': 'Tableau de bord principal',
    '/prof/presence': 'Gestion de la Présence',
    '/prof/profil': 'Mon profil utilisateur',
    // Ajoutez d'autres chemins ici si nécessaire
};

const Header = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();
    // 🔑 ÉTAPE CLÉ : Obtenir le chemin actuel
    const location = useLocation(); 

    // Déterminer le nom de l'en-tête basé sur le chemin
    // useMemo est utilisé pour éviter de recalculer le headerName à chaque rendu inutile
    const headerName = useMemo(() => {
        // La recherche utilise location.pathname pour gérer les chemins exacts
        return PATH_TO_HEADER_NAME[location.pathname] || 'Tableau de Bord'; 
    }, [location.pathname]);

    const handleLogout = () => {
        console.log("Déconnexion de l'utilisateur...");
        
        localStorage.removeItem('user');
        localStorage.removeItem('user_role');

        setIsModalOpen(false);
        
        // Rediriger vers la page de connexion
        navigate('/');
    };

    return (
        <>
            <header className="bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50 flex justify-between items-center p-4 lg:p-6 sticky top-0 z-10 lg:col-start-2">
                {/* 🔑 UTILISATION : headerName est maintenant dynamique */}
                <h2 className="text-xl font-semibold text-gray-800 hidden lg:block">{headerName}</h2>
                
                {/* Navigation mobile (masquée sur grand écran) */}
                <div className="lg:hidden text-lg font-bold text-indigo-600">Menu</div>
                
                {/* Profil utilisateur/Actions */}
                <div className="flex items-center space-x-4">
                    <span className="text-gray-600 font-medium">👋 Bienvenue dans la partie enseignant</span>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-110"
                        aria-label="Déconnexion"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </header>

            {/* Insertion de la Modale */}
            <LogoutModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onConfirmLogout={handleLogout} 
            />
        </>
    );
};

export default Header;