import React, { useState } from 'react';
import { X, Save, AlertTriangle } from 'lucide-react';

// =================================================================
// Composant de la Modale de Confirmation
// =================================================================

const ConfirmationModal = ({ isOpen, onClose, scanData, onConfirmRegister }) => {
    // État local pour le champ 'observation'
    const [observation, setObservation] = useState('');
    const [isSaving, setIsSaving] = useState(false); 
    
    // Tentative de parser les données du QR Code
    let parsedData = {};
    try {
        parsedData = scanData ? JSON.parse(scanData) : {};
    } catch (e) {
        console.error("Erreur de parsing JSON dans la modale:", e);
    }
    
    const handleConfirm = async () => {
        setIsSaving(true);
        
        // Prépare le payload complet 
        const payload = {
            ...parsedData,
            observation: observation.trim() || null, 
        };
        
        await onConfirmRegister(payload);
        
        setIsSaving(false);
        // La fonction onConfirmRegister appellera handleReset et gérera la fermeture
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-70 z-50 flex items-center justify-center transition-opacity duration-300">
            <div 
                className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md m-4 transform transition-all duration-300 scale-100"
                onClick={(e) => e.stopPropagation()}
            >
                {/* En-tête de la Modale */}
                <div className="flex justify-between items-start mb-4 border-b pb-3">
                    <div className="flex items-center">
                        <AlertTriangle className="w-6 h-6 text-orange-500 mr-3" />
                        <h3 className="text-xl font-bold text-gray-800">Confirmer la Présence</h3>
                    </div>
                    <button 
                        onClick={onClose} 
                        className="text-gray-400 hover:text-gray-600 transition"
                        aria-label="Fermer"
                        disabled={isSaving}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Contenu et Détails du Pointage */}
                <div className="text-gray-700 mb-6">
                    <p className="mb-3 font-semibold">
                        Voulez-vous enregistrer la présence pour :
                    </p>
                    
                    <ul className="bg-gray-50 p-3 rounded-lg text-sm border border-gray-200">
                        <li className="mb-1"><span className="font-medium">Matricule:</span> <span className="font-mono text-indigo-700">{parsedData.matricule || 'N/A'}</span></li>
                        <li className="mb-1"><span className="font-medium">Matière:</span> {parsedData.matiere || 'N/A'}</li>
                        <li className="mb-1"><span className="font-medium">Niveau:</span> {parsedData.niveau || 'N/A'}</li>
                        {/* Ajoutez les autres champs (mention, parcours, groupe) si nécessaires */}
                    </ul>
                </div>
                
                {/* Champ d'Observation */}
                <div className="mb-6">
                    <label htmlFor="observation" className="block text-sm font-medium text-gray-700 mb-2">
                        Observation (Optionnel) :
                    </label>
                    <textarea
                        id="observation"
                        rows="3"
                        value={observation}
                        onChange={(e) => setObservation(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="Ex: Retard de 10 minutes, absence de justificatif, etc."
                        disabled={isSaving}
                    ></textarea>
                </div>

                {/* Boutons d'Action */}
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                        disabled={isSaving}
                    >
                        Annuler
                    </button>
                    <button
                        onClick={handleConfirm}
                        className="px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 transition shadow-md shadow-green-500/30 flex items-center justify-center"
                        disabled={isSaving}
                    >
                        {isSaving ? 'Enregistrement...' : 'Confirmer & Enregistrer'}
                    </button>
                </div>
            </div>
        </div>
    );
};
// Fin de la modale
// =================================================================