import React, { useState } from 'react';
// LogOut n'est plus nécessaire ici car il est dans Header.jsx
// Les icônes ne sont plus nécessaires ici car elles sont dans Sidebar.jsx
import Sidebar from '../../../Components/delegue/sidebar';
import Header from '../../../Components/delegue/header';

// Un composant simple pour les cartes (widgets)
const WidgetCard = ({ title, value, color }) => (
    <div className={`group p-6 rounded-2xl shadow-xl ${color} transition-all duration-500 ease-out transform hover:scale-105 hover:shadow-2xl cursor-pointer border border-gray-100 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide relative z-10">{title}</h3>
        <p className="mt-3 text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent relative z-10">{value}</p>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-indigo-500/10 to-transparent rounded-tl-full transform translate-x-8 translate-y-8"></div>
    </div>
);

function Dashboard() {
    // ÉTAPE CLÉ : Gérer la page active avec useState
    const [currentPage, setCurrentPage] = useState('Tableau de bord'); // Page de départ

    // Fonction pour déterminer le contenu de <main>
    const renderMainContent = () => {
                return (
                    // Contenu original de la vue d'ensemble
                    <>
                        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-gray-800 to-indigo-600 bg-clip-text text-transparent mb-8">Vue d'ensemble</h1>

                        {/* Section des Widgets (cartes) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                            <WidgetCard title="Visites du Mois" value="15,450" color="bg-white" />
                            <WidgetCard title="Ventes Totales" value="$32,800" color="bg-white" />
                            <WidgetCard title="Nouveaux Clients" value="452" color="bg-white" />
                            <WidgetCard title="Taux de Rétention" value="92%" color="bg-white" />
                        </div>

                        {/* Section des Graphiques / Tableaux */}
                        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                                    <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                                    Performance du trafic
                                </h3>
                                <div className="h-64 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-gradient-to-br from-gray-50 to-white">
                                    [ Placeholder pour Graphique ]
                                </div>
                            </div>
                            
                            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                                    <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                                    Liste de Tâches
                                </h3>
                                <ul className="space-y-3">
                                    <li className="p-4 bg-gradient-to-r from-gray-50 to-indigo-50/30 rounded-xl hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 hover:border-indigo-200">Mettre à jour le rapport Q4</li>
                                    <li className="p-4 bg-gradient-to-r from-gray-50 to-indigo-50/30 rounded-xl hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 hover:border-indigo-200">Répondre aux tickets clients (12)</li>
                                    <li className="p-4 bg-gradient-to-r from-gray-50 to-indigo-50/30 rounded-xl hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 hover:border-indigo-200">Planifier la prochaine réunion</li>
                                </ul>
                            </div>
                        </section>
                    </>
                );

    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col lg:grid lg:grid-cols-[280px_1fr] lg:grid-rows-[70px_1fr]">
            
            {/* 1. SIDEBAR : On passe la page active et le setter pour la mettre à jour */}
            <Sidebar activePageName={currentPage} onNavigate={setCurrentPage} />

            <Header />

            {/* 3. MAIN CONTENT (Contenu Principal) */}
            <main className="flex-1 p-4 lg:p-8 overflow-y-auto lg:col-start-2">
                {renderMainContent()}
            </main>

        </div>
    );
}

export default Dashboard;