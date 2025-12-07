import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Filter, Search, X, Calendar, Book, Users, Layers, ListChecks, Loader2 } from 'lucide-react';

// Composants de mise en page
import Sidebar from '../../../Components/prof/sidebar';
import Header from '../../../Components/prof/header';

const API_BASE_URL = 'http://localhost:8000/api';

// =================================================================
// Composant 1 : Modale de Filtre (FiltreModal)
// =================================================================

const availableFilters = {
    'Informatique': {
        parcours: {
            'GB': ['L1', 'L2', 'L3', 'M1', 'M2'],
            'IG': ['L1', 'L2', 'L3', 'M1', 'M2'],
            'ASR': ['L1', 'L2', 'L3', 'M1', 'M2'],
        }
    },
    'Inteligence artificielle': {
        parcours: {
            'GID': ['M1', 'M2'],
            'OCC': ['M1', 'M2'],
        }
    },
    'Expertise digitale': {
        parcours: {
            'MDI': ['L1', 'L2', 'L3'],
            'ASI': ['L1', 'L2', 'L3'],
        }
    },
};
// Obtenir toutes les mentions disponibles pour le premier champ SELECT
const allMentions = Object.keys(availableFilters);

// Obtenir tous les niveaux uniques pour le cas général (ou un niveau non filtré)
const allNiveaux = Array.from(
    new Set(Object.values(availableFilters).flatMap(m =>
        Object.values(m.parcours).flat()
    ))
).sort();


// =================================================================
// Composant 1 : Modale de Filtre (FiltreModal)
// =================================================================

const FiltreModal = ({ isOpen, onClose, initialFilters, onApplyFilters }) => {
    // État local pour le formulaire de filtre
    const [localFilters, setLocalFilters] = useState(initialFilters);

    useEffect(() => {
        setLocalFilters(initialFilters);
    }, [initialFilters]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        let newFilters = { ...localFilters, [name]: value };

        // 🔑 LOGIQUE DE MISE À JOUR CONDITIONNELLE 🔑

        if (name === 'mention') {
            // Si la mention change, réinitialiser parcours et niveau
            newFilters.parcours = '';
            newFilters.niveau = '';
        } else if (name === 'parcours') {
            // Si le parcours change, réinitialiser niveau
            newFilters.niveau = '';
        }

        setLocalFilters(newFilters);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        onApplyFilters(localFilters);
        onClose();
    };

    if (!isOpen) return null;

    // --- CALCUL DES OPTIONS DYNAMIQUES ---

    // 1. Déterminer les parcours disponibles en fonction de la mention sélectionnée
    const selectedMentionData = availableFilters[localFilters.mention];
    const availableParcours = selectedMentionData
        ? Object.keys(selectedMentionData.parcours)
        : [];

    // 2. Déterminer les niveaux disponibles en fonction du parcours sélectionné
    const selectedParcoursData = selectedMentionData && selectedMentionData.parcours[localFilters.parcours];
    const availableNiveaux = selectedParcoursData
        ? selectedParcoursData
        : allNiveaux; // Si aucun parcours n'est sélectionné ou si la mention est vide, on affiche tous les niveaux possibles

    // Les options de Matière restent statiques (pour cet exemple)
    const matieres = ['Apprentissage Profond', 'Sécurité Réseaux Avancée', 'R.O'];


    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-70 z-50 flex items-center justify-center transition-opacity duration-300">
            <div
                className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg m-4 transform transition-all duration-300 scale-100"
                onClick={(e) => e.stopPropagation()}
            >
                {/* En-tête de la Modale (Inchangé) */}
                <div className="flex justify-between items-start mb-4 border-b pb-3">
                    <div className="flex items-center">
                        <Filter className="w-6 h-6 text-indigo-600 mr-3" />
                        <h3 className="text-xl font-bold text-gray-800">Filtrer les présences</h3>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition" aria-label="Fermer">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Formulaire de Filtre */}
                <form onSubmit={handleFilterSubmit} className="space-y-4">

                    {/* Mention */}
                    <div>
                        <label htmlFor="mention" className="block text-sm font-medium text-gray-700 mb-1">Mention</label>
                        <select
                            id="mention"
                            name="mention"
                            value={localFilters.mention}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                        >
                            <option value="">Toutes les mentions</option>
                            {allMentions.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>

                    {/* Niveau et Parcours (Affichage conditionnel) */}
                    <div className="grid grid-cols-2 gap-3">
                        {/* Parcours */}
                        <div className={`${localFilters.mention ? 'block' : 'opacity-50 pointer-events-none'}`}>
                            <label htmlFor="parcours" className="block text-sm font-medium text-gray-700 mb-1">Parcours</label>
                            <select
                                id="parcours"
                                name="parcours"
                                value={localFilters.parcours}
                                onChange={handleChange}
                                disabled={!localFilters.mention}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            >
                                <option value="">Tous les parcours</option>
                                {availableParcours.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            {!localFilters.mention && <p className="text-xs text-red-500 mt-1">Sélectionnez une mention d'abord</p>}
                        </div>

                        {/* Niveau */}
                        <div className={`${localFilters.mention || localFilters.parcours ? 'block' : 'opacity-50 pointer-events-none'}`}>
                            <label htmlFor="niveau" className="block text-sm font-medium text-gray-700 mb-1">Niveau</label>
                            <select
                                id="niveau"
                                name="niveau"
                                value={localFilters.niveau}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            >
                                <option value="">Tous les niveaux</option>
                                {availableNiveaux.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Matière et Date (Inchangé) */}
                    <div className="grid grid-cols-2 gap-3">
                        {/* Matière */}
                        <div>
                            <label htmlFor="matiere" className="block text-sm font-medium text-gray-700 mb-1">Matière</label>
                            <select
                                id="matiere"
                                name="matiere"
                                value={localFilters.matiere}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            >
                                <option value="">Toutes les matières</option>
                                {matieres.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>

                        {/* Date */}
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                                Date de Pointage
                            </label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                value={localFilters.date}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            />
                        </div>
                    </div>

                    {/* Boutons d'Action (Inchangé) */}
                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            className="px-6 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition flex items-center"
                        >
                            <Search className="w-4 h-4 mr-2" />
                            Filtrer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// =================================================================
// Composant 2 : Page Principale (Presence)
// =================================================================

const Presence = () => {
    const today = new Date().toISOString().split('T')[0];

    // 1. État des filtres (valeurs par défaut)
    const [filters, setFilters] = useState({
        mention: '',
        parcours: '',
        niveau: '',
        date: today, // Date du jour par défaut
        matiere: '',
    });

    // 2. État de l'affichage
    const [pointages, setPointages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Fonction pour récupérer les pointages via l'API
    const fetchPointages = useCallback(async (currentFilters) => {
        setLoading(true);
        setError(null);
        setPointages([]);

        try {
            // L'API reçoit les filtres comme paramètres de requête (query params)
            const response = await axios.get(`${API_BASE_URL}/pointages/filtered`, {
                params: currentFilters,
            });

            setPointages(response.data); // Assurez-vous que Laravel renvoie un tableau de pointages

            if (response.data.length === 0) {
                setError("Aucun pointage trouvé pour ces critères de recherche.");
            }

        } catch (err) {
            console.error("Erreur lors de la récupération des pointages:", err);
            setError("Erreur de connexion au serveur ou de récupération des données.");
        } finally {
            setLoading(false);
        }
    }, []);

    // Hook pour charger les données initiales ou lorsque les filtres changent
    useEffect(() => {
        fetchPointages(filters);
    }, [filters, fetchPointages]); // Déclenche le rechargement lors de la modification des filtres

    // Gestionnaire pour l'application des filtres depuis la modale
    const handleApplyFilters = (newFilters) => {
        setFilters(newFilters);
    };

    return (
        <div className="flex min-h-screen bg-gray-50">

            <Sidebar />

            <div className="flex-1 flex flex-col">
                <div className='lg:pl-[280px]'>
                    <Header />
                </div>

                <main className="flex-1 p-6 lg:pl-[300px] overflow-y-auto">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                        <ListChecks className="w-7 h-7 mr-3 text-indigo-600" />
                        Historique des présences
                    </h1>

                    {/* Barre d'action */}
                    <div className="mb-6 flex justify-between items-center">
                        <p className="text-gray-600 text-sm">
                            Filtres Actuels : Date: <span className="font-medium text-indigo-600">{filters.date}</span>, Matière: <span className="font-medium text-indigo-600">{filters.matiere || 'Toutes'}</span>, Niveau: <span className="font-medium text-indigo-600">{filters.niveau || 'Tous'}</span>
                        </p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition flex items-center shadow-md"
                        >
                            <Filter className="w-4 h-4 mr-2" />
                            Modifier les Filtres
                        </button>
                    </div>

                    {/* Affichage des résultats */}
                    {loading ? (
                        <div className="flex justify-center items-center h-64 text-indigo-600">
                            <Loader2 className="w-8 h-8 animate-spin mr-2" />
                            Chargement des données...
                        </div>
                    ) : error ? (
                        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg max-w-xl mx-auto">
                            {error}
                        </div>
                    ) : (
                        <PointageTable pointages={pointages} />
                    )}

                </main>
            </div>

            {/* Modale de Filtre */}
            <FiltreModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                initialFilters={filters}
                onApplyFilters={handleApplyFilters}
            />
        </div>
    );
};

export default Presence;


// =================================================================
// Composant 3 : Tableau d'Affichage des Pointages (PointageTable)
// =================================================================

const PointageTable = ({ pointages }) => {

    if (pointages.length === 0) {
        return (
            <div className="p-8 bg-white border border-gray-200 rounded-xl text-center text-gray-500 mt-8">
                <Search className="w-10 h-10 mx-auto mb-3" />
                <p className="font-semibold">Aucun enregistrement trouvé.</p>
                <p className="text-sm">Veuillez ajuster vos critères de recherche.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto bg-white shadow-xl rounded-xl border border-gray-100 mt-4">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matricule</th>
                        {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom/Prénom</th> */}
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matière</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mention</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Niveau / Parcours</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Heure</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Observation</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {pointages.map((p, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-indigo-700">{p.matricule}</td>
                            {/* NOTE : L'objet pointage ne contient pas "nom" ou "prenom" selon votre $fillable.
                                Vous devrez joindre (join) la table 'users' ou 'etudiants' dans Laravel 
                                pour récupérer ces informations. En attendant, on affiche N/A.
                            */}
                            {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">N/A (Jointure requise)</td> */}
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{p.matiere}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{p.mention}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {p.niveau} ({p.parcours})
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {new Date(p.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td className="px-6 py-4 whitespace-pre-wrap text-sm text-gray-700">
                                {p.observation || '—'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};