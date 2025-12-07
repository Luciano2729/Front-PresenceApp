import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Briefcase, LogOut, XCircle } from 'lucide-react'; 

// Importez les composants de mise en page
import Sidebar from '../../../Components/delegue/sidebar';
import Header from '../../../Components/delegue/header';

const Profil = () => {
    // État pour stocker les informations de l'utilisateur
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // --- LOGIQUE DE CHARGEMENT ET DÉCONNEXION (Inchangée) ---

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem('user');
            const storedRole = localStorage.getItem('user_role');

            if (storedUser && storedRole) {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
                setRole(storedRole);
            } else {
                setError("Aucune information utilisateur trouvée. Veuillez vous connecter.");
            }
        } catch (e) {
            console.error("Erreur de parsing des données utilisateur:", e);
            setError("Erreur de chargement des données de profil.");
        }
    }, []); 

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('user_role');
        navigate('/login');
    };
    
    // --- RENDU DU CONTENU PRINCIPAL ---

    // Affichage des erreurs
    if (error) {
        // Le contenu d'erreur est affiché à l'intérieur de la zone de contenu
        return (
            <div className="flex">
                <Sidebar />
                <div className="flex-1">
                    <Header />
                    <main className="p-6">
                        <div className="max-w-md mx-auto p-6 bg-red-50 rounded-xl shadow-md flex items-center space-x-4 mt-10">
                            <XCircle className="h-10 w-10 text-red-500" />
                            <div>
                                <div className="text-xl font-medium text-red-700">Erreur de Profil</div>
                                <p className="text-sm text-red-600">{error}</p>
                                <button 
                                    onClick={() => navigate('/')}
                                    className="mt-3 text-sm text-indigo-600 hover:text-indigo-800 font-semibold"
                                >
                                    Aller à la page de connexion
                                </button>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        );
    }

    if (!user) {
        // Le contenu de chargement est affiché à l'intérieur de la zone de contenu
        return (
             <div className="flex">
                <Sidebar />
                <div className="flex-1">
                    <Header />
                    <main className="p-6">
                         <div className="max-w-md mx-auto mt-10 p-6 text-center text-gray-500">
                             Chargement du profil...
                         </div>
                    </main>
                </div>
            </div>
        );
    }

    // Extraction des champs utilisateur pour un affichage propre
    const { 
        nom, prenom,
        email: userEmail, 
        matricule, 
    } = user;

    return (
        // 🔑 1. STRUCTURE PRINCIPALE : FLEX container pour côte à côte
        <div className="flex min-h-screen bg-gray-50">
            
            {/* 🔑 2. SIDEBAR */}
            <Sidebar />

            {/* 🔑 3. CONTENU PRINCIPAL : La zone restante */}
            <div className="flex-1 flex flex-col">
                
                {/* 🔑 4. HEADER */}
                <Header />
                
                {/* 🔑 5. ZONE DE CONTENU / MAIN */}
                <main className="flex-1 p-6">
                    <div className="max-w-lg mx-auto">
                        <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
                            
                            {/* ... CONTENU DE LA PAGE DE PROFIL ... */}
                            
                            <div className="flex justify-center mb-6">
                                <User className="h-16 w-16 text-indigo-600 bg-indigo-50 p-3 rounded-full" />
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900 text-center mb-1">
                                {`${nom} ${prenom}` || name || "Utilisateur Inconnu"}
                            </h2>
                            
                            <p className="text-center text-indigo-600 font-semibold mb-6">
                                Rôle: {role || "Non défini"}
                            </p>

                            <div className="space-y-4 border-t pt-4">
                                {/* Détail: Rôle */}
                                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                    <Briefcase className="h-5 w-5 text-gray-500 mr-3" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Rôle d'accès</p>
                                        <p className="text-md text-gray-800 font-semibold">{role}</p>
                                    </div>
                                </div>
                                
                                {/* Détail: Email */}
                                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                    <Mail className="h-5 w-5 text-gray-500 mr-3" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Adresse e-mail</p>
                                        <p className="text-md text-gray-800">{userEmail}</p>
                                    </div>
                                </div>

                                {/* Détail: Matricule */}
                                {matricule && (
                                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                        <User className="h-5 w-5 text-gray-500 mr-3" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Matricule</p>
                                            <p className="text-md text-gray-800 font-mono">{matricule}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* <button
                                onClick={handleLogout}
                                className="w-full mt-8 flex items-center justify-center px-4 py-3 border border-transparent text-sm font-medium rounded-xl shadow-sm text-white bg-red-600 hover:bg-red-700 transition duration-150"
                            >
                                <LogOut className="w-5 h-5 mr-2" />
                                Déconnexion
                            </button> */}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Profil;