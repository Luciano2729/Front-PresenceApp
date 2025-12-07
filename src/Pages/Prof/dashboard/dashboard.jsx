import React, { useState } from 'react';
import { BookOpen, UserCheck, Clock, Layers } from 'lucide-react'; // Nouvelles icônes pour les métriques
import Sidebar from '../../../Components/prof/sidebar';
import Header from '../../../Components/prof/header';

// =================================================================
// Composant 1 : WidgetCard (Mis à jour avec des icônes pertinentes)
// =================================================================

const WidgetCard = ({ title, value, color, Icon }) => (
    <div className={`group p-6 rounded-2xl shadow-xl ${color} transition-all duration-500 ease-out transform hover:scale-105 hover:shadow-2xl cursor-pointer border border-gray-100 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Icône de l'indicateur */}
        <div className={`p-3 w-12 h-12 rounded-full bg-indigo-50/70 text-indigo-600 mb-3 relative z-10 flex items-center justify-center`}>
            <Icon className="w-6 h-6" />
        </div>

        <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide relative z-10">{title}</h3>
        <p className="mt-1 text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent relative z-10">{value}</p>
        
        {/* Design de fond */}
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-indigo-500/10 to-transparent rounded-tl-full transform translate-x-8 translate-y-8"></div>
    </div>
);

// =================================================================
// Composant 2 : Tableau de Bord Principal (Dashboard)
// =================================================================

function Dashboard() {
    const [currentPage, setCurrentPage] = useState('Tableau de bord'); // Page de départ

    // Fonction pour déterminer le contenu de <main>
    const renderMainContent = () => {
        // NOTE: Si vous ajoutez d'autres vues via la Sidebar,
        // vous utiliseriez un switch ici : switch(currentPage) { case 'Présence': return <PresenceView />; ... }

        return (
            <>
                {/* <h1 className="text-3xl font-extrabold bg-gradient-to-r from-gray-800 to-indigo-600 bg-clip-text text-transparent mb-8">
                    Tableau de Bord Enseignant
                </h1> */}

                {/* 1. Section des Indicateurs Clés (Widgets) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                    <WidgetCard 
                        title="Classes Assurées" 
                        value="4" 
                        color="bg-white" 
                        Icon={Layers} 
                    />
                    <WidgetCard 
                        title="Heures de Cours ce Mois" 
                        value="8h" 
                        color="bg-white" 
                        Icon={Clock} 
                    />
                    <WidgetCard 
                        title="Taux de Présence Moyen" 
                        value="95%" 
                        color="bg-white" 
                        Icon={UserCheck} 
                    />
                    <WidgetCard 
                        title="Matières à Enseigner" 
                        value="6" 
                        color="bg-white" 
                        Icon={BookOpen} 
                    />
                </div>

                {/* 2. Section de Suivi de Présence et Alertes */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Graphique de Présence / Taux par Classe */}
                    {/* <div className="lg:col-span-2 bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                            <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                            Taux de Présence par Matière
                        </h3>
                        <div className="h-64 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-gradient-to-br from-gray-50 to-white">
                            [ Placeholder pour Diagramme/Graphique (e.g., Courbes ou Barres) ]
                        </div>
                    </div> */}
                    
                    {/* Liste des Prochains Cours et Alertes */}
                    <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                            <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                            Prochains cours & alertes
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-200 shadow-sm text-indigo-800 font-semibold">
                                <span className="font-bold mr-1">[10:00]</span> M2 GID - Sécurité Avancée
                            </li>
                             <li className="p-4 bg-orange-50/50 rounded-xl border border-orange-200 shadow-sm text-orange-800 font-semibold">
                                <span className="font-bold mr-1">[ALERTE]</span> 5 Absents à vérifier pour L3 GB (Apprentissage Profond)
                            </li>
                            <li className="p-4 bg-gray-50/50 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200 cursor-pointer text-gray-800">
                                <span className="font-bold mr-1">[14:00]</span> M1 IG - Gestion de Projet
                            </li>
                        </ul>
                    </div>
                </section>
                
                {/* 3. Détail des Classes / Répartition de la Charge */}
                <section className="mt-8">
                    <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                            <span className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></span>
                            Récapitulatif des classes
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matière</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classe</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Heures Total</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Taux de Présence</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {/* Données Simples */}
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Apprentissage Profond</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">L3 ASR</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">18h</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">98.1%</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Sécurité Avancée</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">M2 GID</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">12h</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-yellow-600">90.5%</td>
                                    </tr>
                                     <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Gestion de Projet</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">M1 GB</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">14h</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600">85.0%</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </>
        );

    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col lg:grid lg:grid-cols-[280px_1fr] lg:grid-rows-[70px_1fr]">
            
            {/* 1. SIDEBAR */}
            <Sidebar activePageName={currentPage} onNavigate={setCurrentPage} />

            {/* 2. HEADER */}
            <Header />

            {/* 3. MAIN CONTENT (Contenu Principal) */}
            <main className="flex-1 p-4 lg:p-8 overflow-y-auto lg:col-start-2">
                {renderMainContent()}
            </main>

        </div>
    );
}

export default Dashboard;