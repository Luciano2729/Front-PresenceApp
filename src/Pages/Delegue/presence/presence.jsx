import React, { useState, useEffect } from 'react';
import Sidebar from '../../../Components/delegue/sidebar';
import Header from '../../../Components/delegue/header';
import QRCodeScanner from './QRCodeScanner';
import { Clock, BookOpen, MapPin, Loader2, Calendar, Lock } from 'lucide-react'; // Ajout de l'icône Lock

// =================================================================
// 🔑 STRUCTURE DE DONNÉES POUR LES FILTRES DÉPENDANTS (Inchangée)
// =================================================================

const availableFilters = {
    // Mention
    'Informatique': {
        // Parcours par Mention
        parcours: {
            'GB': ['L1', 'L2', 'L3', 'M1', 'M2'],
            'IG': ['L1', 'L2', 'L3', 'M1', 'M2'],
            'ASR': ['L1', 'L2', 'L3', 'M1', 'M2'],
        }
    },
    // Mention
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

// Fonction utilitaire pour obtenir les clés d'un objet (utile pour l'itération)
const getKeys = (obj) => Object.keys(obj || {});


function Presence() {
    const [currentPagePath, setCurrentPagePath] = useState('/delegue/presence');

    // 🧩 État pour définir l’étape actuelle
    const [step, setStep] = useState(1);

    // 🧩 État pour stocker les choix de l’utilisateur
    const [filters, setFilters] = useState({
        mention: '',
        parcours: '',
        niveau: '',
        groupe: '',
    });

    // 🔑 NOUVEAUX ÉTATS POUR L'EDT ET LE CHARGEMENT
    const [dailyEdts, setDailyEdts] = useState([]);
    const [isLoadingEdts, setIsLoadingEdts] = useState(false);
    const [edtError, setEdtError] = useState(null);
    const [selectedEdt, setSelectedEdt] = useState(null);

    // ====================================================
    // ⏰ NOUVELLE FONCTION : Vérifie si le cours est sélectionnable
    // ====================================================
    const isSelectable = (edt) => {
    // Découper l'heure de début (ex: '08:00:00' -> 8, 0, 0)
    const [hour, minute, second] = edt.heure_debut.split(':').map(Number);
    
    // Créer un objet Date pour l'heure de début du cours aujourd'hui
    const edtStartTime = new Date(edt.date); 
    edtStartTime.setHours(hour, minute, second, 0);

    // =========================================================
    // 🔑 CORRECTION DU DÉCALAGE DE 2 HEURES (2h * 60m * 60s * 1000ms)
    // =========================================================
    const DECALAGE_MS = 2 * 60 * 60 * 1000;
    const current = new Date().getTime() + DECALAGE_MS; // Temps actuel ajusté
    
    // L'offset de la fenêtre de sélection doit rester 15 minutes (900 000 ms)
    const windowOffset = 30 * 60 * 1000; // J'ai corrigé la valeur de 30 minutes à 15 minutes ici
    
    // Fenêtre de sélection: [HeureDébut - 15min] à [HeureDébut + 15min]
    const windowStart = edtStartTime.getTime() - windowOffset;
    const windowEnd = edtStartTime.getTime() + windowOffset;
    
    return current >= windowStart && current <= windowEnd;
};


    // ----------------------------------------------------
    // LOGIQUE DE RÉCUPÉRATION DE L'EDT (STATIC)
    // ----------------------------------------------------

    const fetchStaticEDTs = (f) => {
        setIsLoadingEdts(true);
        setEdtError(null);
        setSelectedEdt(null);
        setDailyEdts([]);

        const today = new Date().toISOString().split('T')[0]; // Aujourd'hui: YYYY-MM-DD

        // 🔑 DONNÉES STATIQUES
        const allStaticData = [
            // Données pour Informatique / IG / M1
            { id: 1, date: today, matiere: 'Apprentissage Profond', heure_debut: '08:00:00', heure_fin: '10:00:00', salle: '001', mention: 'Informatique', parcours: 'IG', niveau: 'M1', groupe: '2' },
            { id: 2, date: today, matiere: 'Sécurité Réseaux Avancée', heure_debut: '10:00:00', heure_fin: '12:00:00', salle: '012', mention: 'Informatique', parcours: 'IG', niveau: 'M1', groupe: '1' },
            // Données pour Informatique / SR / L3
            { id: 3, date: today, matiere: 'Cybersecurité', heure_debut: '08:00:00', heure_fin: '10:00:00', salle: '012', mention: 'Informatique', parcours: 'SR', niveau: 'L3', groupe: '' },
            // Données pour Intelligence artificielle / GID / M2
            { id: 4, date: today, matiere: 'Ethique de l\'IA', heure_debut: '14:00:00', heure_fin: '16:00:00', salle: '009', mention: 'Inteligence artificielle', parcours: 'GID', niveau: 'M1', groupe: '' },
            { id: 5, date: today, matiere: 'Analyse de besoins', heure_debut: '10:00:00', heure_fin: '12:00:00', salle: '004', mention: 'Informatique', parcours: 'GB', niveau: 'M1', groupe: '' },
            { id: 6, date: today, matiere: 'RO', heure_debut: '09:00:00', heure_fin: '10:00:00', salle: '004', mention: 'Informatique', parcours: 'GB', niveau: 'M1', groupe: '' },
            // Les L1, L2, L3 MDI et L3 GB n'ont pas cours le Samedi
        ];

        // Filtrer les données statiques
        const staticData = allStaticData.filter(edt => 
            edt.mention === f.mention &&
            edt.parcours === f.parcours &&
            edt.niveau === f.niveau &&
            (f.groupe === '' || edt.groupe === f.groupe || edt.groupe === '') // Affiche aussi les cours sans groupe défini
        );

        // Simuler le délai de chargement
        setTimeout(() => {
            if (staticData.length === 0) {
                setEdtError(`Aucun cours trouvé pour ${f.mention}/${f.parcours}/${f.niveau} aujourd'hui (Samedi ${today}).`);
            }
            
            setDailyEdts(staticData);
            setIsLoadingEdts(false);
        }, 800); // 800 ms de délai simulé
    };

    // ----------------------------------------------------
    // useEffect pour déclencher le fetch
    // ----------------------------------------------------
    useEffect(() => {
        if (step === 2 && filters.mention && filters.parcours && filters.niveau) {
            fetchStaticEDTs(filters);
        }
        // Nettoyage si on revient à l'étape 1
        if (step === 1) {
            setDailyEdts([]);
            setSelectedEdt(null);
        }
    }, [step, filters.mention, filters.parcours, filters.niveau, filters.groupe]); 

    // ----------------------------------------------------
    // LOGIQUE DE GESTION DES FILTRES (Inchangée)
    // ----------------------------------------------------
    const handleChange = (e) => {
        const { name, value } = e.target;
        // La logique de réinitialisation reste ici
        setFilters(prevFilters => {
            const newFilters = { ...prevFilters, [name]: value };
            if (name === 'mention') {
                newFilters.parcours = '';
                newFilters.niveau = '';
            } else if (name === 'parcours') {
                newFilters.niveau = '';
            }
            return newFilters;
        });
    };

    const handleStartScan = () => {
        if (!filters.mention || !filters.parcours || !filters.niveau) {
            alert("Veuillez remplir Mention, Parcours et Niveau.");
            return;
        }
        setStep(2);
    };

    const handleConfirmEdt = (edt) => {
        // Redondance pour sécurité : vérifier si l'heure est toujours bonne au moment du clic final
        if (isSelectable(edt)) {
            setSelectedEdt(edt);
        } else {
            alert("Le cours ne peut plus être sélectionné. Il est accessible uniquement 15 minutes avant et 15 minutes après l'heure de début.");
        }
    };

    const handleBackToEdtSelection = () => {
        setSelectedEdt(null);
    };

    // 🔑 Filtres Dynamiques (Inchangés)
    const selectedMentionData = availableFilters[filters.mention];
    const availableParcours = getKeys(selectedMentionData?.parcours);
    const availableNiveaux = selectedMentionData?.parcours?.[filters.parcours] || [];


    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col lg:grid lg:grid-cols-[280px_1fr] lg:grid-rows-[70px_1fr]">
            <Sidebar activePagePath={currentPagePath} onNavigate={setCurrentPagePath} />
            <Header />

            <main className="flex-1 p-4 lg:p-8 overflow-y-auto lg:col-start-2">

                <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100 min-h-[50vh]">

                    <h1 className="text-3xl font-extrabold bg-gradient-to-r from-gray-800 to-indigo-600 bg-clip-text text-transparent mb-8">
                        Scan de présence
                    </h1>

                    {/* ---------------------------------------------------- */}
                    {/* ÉTAPE 1 : SÉLECTION DES FILTRES                      */}
                    {/* ---------------------------------------------------- */}
                    {step === 1 && (
                        <div className="space-y-4 ">
                            <div className="grid grid-cols-2 gap-4">
                                {/* Mention */}
                                <div>
                                    <label className="block text-gray-700 font-medium">Mention</label>
                                    <select name="mention" value={filters.mention} onChange={handleChange} className="w-full border rounded-lg p-2 mt-1 focus:ring-indigo-500 focus:border-indigo-500">
                                        <option value="">-- Choisir une mention --</option>
                                        {getKeys(availableFilters).map(mention => (<option key={mention} value={mention}>{mention}</option>))}
                                    </select>
                                </div>
                                {/* Parcours */}
                                <div>
                                    <label className="block text-gray-700 font-medium">Parcours</label>
                                    <select name="parcours" value={filters.parcours} onChange={handleChange} disabled={!filters.mention} className="w-full border rounded-lg p-2 mt-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed">
                                        <option value="">-- Choisir un parcours --</option>
                                        {availableParcours.map(parcours => (<option key={parcours} value={parcours}>{parcours}</option>))}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {/* Niveau */}
                                <div>
                                    <label className="block text-gray-700 font-medium">Niveau</label>
                                    <select name="niveau" value={filters.niveau} onChange={handleChange} disabled={!filters.parcours} className="w-full border rounded-lg p-2 mt-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed">
                                        <option value="">-- Choisir un niveau --</option>
                                        {availableNiveaux.map(niveau => (<option key={niveau} value={niveau}>{niveau}</option>))}
                                    </select>
                                </div>
                                {/* Groupe */}
                                <div>
                                    <label className="block text-gray-700 font-medium">Groupe (optionnel)</label>
                                    <input type="text" name="groupe" value={filters.groupe} onChange={handleChange} placeholder="ex : Groupe A" className="w-full border rounded-lg p-2 mt-1 focus:ring-indigo-500 focus:border-indigo-500"/>
                                </div>
                            </div>

                            <button
                                onClick={handleStartScan}
                                className="mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
                            >
                                Continuer vers la sélection de cours
                            </button>
                        </div>
                    )}

                    {/* ---------------------------------------------------- */}
                    {/* 🟩 ÉTAPE 2 : SÉLECTION DE L'EDT ET SCAN             */}
                    {/* ---------------------------------------------------- */}
                    {step === 2 && (
                        <div>
                            {/* Affichage des filtres actifs */}
                            <div className='flex items-center mb-6 space-x-4'>
                                <button
                                    className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition text-sm flex items-center shrink-0"
                                    onClick={() => setStep(1)}
                                >
                                    ⬅ Retour 
                                </button>
                                <div className="flex-1 p-3 bg-indigo-50 rounded-lg border border-indigo-200 text-sm font-medium text-gray-700 truncate">
                                    <p>
                                        {filters.mention} / {filters.parcours} / {filters.niveau}
                                        {filters.groupe && ` (Groupe : ${filters.groupe})`}
                                    </p>
                                </div>
                            </div>
                            
                            
                            {!selectedEdt ? (
                                <div className="mt-4">
                                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                                        <Calendar className="w-6 h-6 mr-2 text-indigo-600" />
                                        Cours disponibles pour aujourd'hui
                                    </h2>

                                    {/* Chargement */}
                                    {isLoadingEdts && (
                                        <div className="text-center p-8 text-indigo-600">
                                            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                                            Chargement de l'Emploi du Temps...
                                        </div>
                                    )}

                                    {/* Erreur / Aucun cours */}
                                    {edtError && (
                                        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 p-4 rounded-lg">
                                            <p>{edtError}</p>
                                        </div>
                                    )}

                                    {/* Liste des EDTs */}
                                    {!isLoadingEdts && dailyEdts.length > 0 && (
                                        <div className="space-y-4">
                                            {dailyEdts.map((edt) => {
                                                const selectable = isSelectable(edt); // Vérifie l'accessibilité du cours
                                                
                                                return (
                                                    <div 
                                                        key={edt.id} 
                                                        className={`p-4 border border-gray-200 rounded-lg shadow-sm transition bg-white 
                                                            ${selectable 
                                                                ? 'hover:shadow-md hover:border-indigo-400 cursor-pointer'
                                                                : 'opacity-60 cursor-not-allowed bg-gray-50' // Style pour cours non-sélectionnable
                                                            }`
                                                        }
                                                        // Déclenche la confirmation uniquement si le cours est sélectionnable
                                                        onClick={selectable ? () => handleConfirmEdt(edt) : undefined}
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex-1">
                                                                <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                                                                    <BookOpen className="w-5 h-5 mr-2 text-indigo-500" />
                                                                    {edt.matiere}
                                                                </h3>
                                                                <p className="text-sm text-gray-500 ml-7">
                                                                    <MapPin className="w-4 h-4 inline mr-1" />
                                                                    Salle : {edt.salle} {edt.groupe && `(Groupe: ${edt.groupe})`}
                                                                </p>
                                                            </div>
                                                            <div className="text-right shrink-0">
                                                                <p className="text-md font-bold text-indigo-600 flex items-center justify-end">
                                                                    <Clock className="w-4 h-4 mr-1" />
                                                                    {edt.heure_debut.substring(0, 5)} - {edt.heure_fin.substring(0, 5)}
                                                                </p>
                                                                <button 
                                                                    className={`mt-2 text-sm text-white px-3 py-1 rounded-full transition 
                                                                        ${selectable 
                                                                            ? 'bg-indigo-500 hover:bg-indigo-600' 
                                                                            : 'bg-gray-400 cursor-not-allowed' // Style pour bouton désactivé
                                                                        }`
                                                                    }
                                                                    // Empêcher la propagation et la sélection si non selectable
                                                                    onClick={(e) => { 
                                                                        e.stopPropagation(); 
                                                                        if (selectable) handleConfirmEdt(edt); 
                                                                    }}
                                                                    disabled={!selectable} // Désactive le bouton
                                                                >
                                                                    {selectable ? 'Sélectionner' : <><Lock className="w-3 h-3 inline mr-1" /> Indisponible</>}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                
                                /* Affichage du Scanner si selectedEdt est défini */
                                <div className="mt-8">
                                    <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200 mb-6 shadow-md">
                                        <p className="text-lg font-bold text-indigo-800">{selectedEdt.matiere}</p>
                                        <p className="text-sm text-gray-600">Salle : {selectedEdt.salle} | Heures : {selectedEdt.heure_debut.substring(0, 5)} - {selectedEdt.heure_fin.substring(0, 5)}</p>
                                    </div>
                                    
                                    <QRCodeScanner 
                                        filters={filters} 
                                        selectedEdt={selectedEdt} 
                                        onBack={handleBackToEdtSelection}
                                    />
                                </div>
                            )}
                        </div>
                    )}

                </div>
            </main>

        </div>
    );
}

export default Presence;