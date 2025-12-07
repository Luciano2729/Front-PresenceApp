import React, { useState, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { AlertTriangle, CheckCircle, QrCode, RotateCcw, X, Save } from 'lucide-react';

const qrcodeRegionId = "html5qr-code-full-region";

// =================================================================
// Composant de la Modale de Confirmation (Aucune modification requise ici)
// =================================================================

const ConfirmationModal = ({ isOpen, onClose, scanData, onConfirmRegister, filters, selectedEdt }) => {
    // ... (Logique interne de la modale inchangée)
    const [observation, setObservation] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    let parsedData = {};
    try {
        parsedData = scanData ? JSON.parse(scanData) : {};
    } catch (e) {
        // Ignorer l'erreur de parsing si scanData est vide
    }

    const handleConfirm = async () => {
        setIsSaving(true);

        // Prépare le payload complet (données QR + observation)
        const payload = {
            ...parsedData,
            observation: observation.trim() || null,
            // 🚨 Les lignes suivantes sont des données statiques à ajuster :
            matiere: selectedEdt?.matiere || 'N/A', // Exemple : Récupérer la matière du cours sélectionné
            mention: filters?.mention || 'N/A',
            parcours: filters?.parcours || 'N/A',
            niveau: filters?.niveau || 'N/A',
        };

        // Lance la fonction d'enregistrement (appel API)
        await onConfirmRegister(payload);
        setIsSaving(false); // Réinitialisé par la fin de onConfirmRegister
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
                        <h3 className="text-xl font-bold text-gray-800">Confirmer la présence</h3>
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
                        <li className="mb-1"><span className="font-medium">Matricule :</span> <span className="font-mono text-indigo-700">{parsedData.matricule || 'N/A'}</span></li>
                        <li className="mb-1"><span className="font-medium">Nom :</span> {parsedData.nom || 'N/A'}</li>
                        <li className="mb-1"><span className="font-medium">Prénom(s) :</span> {parsedData.prenom || 'N/A'}</li>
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
                        {isSaving ? (
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        ) : (
                            <Save className="w-5 h-5 mr-2" />
                        )}
                        {isSaving ? 'Enregistrement...' : 'Confirmer & Enregistrer'}
                    </button>
                </div>
            </div>
        </div>
    );
};


// =================================================================
// Composant Principal : QRCodeScanner
// =================================================================

const QRCodeScanner = ({ filters, selectedEdt, onBack }) => {

    const [scanResult, setScanResult] = useState({
        data: null,
        error: null,
        status: 'prêt'
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const html5QrcodeScannerRef = useRef(null);

    // Configuration de base pour le scanner
    const scannerConfig = {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        facingMode: 'environment',
    };

    // 🔑 FONCTION POUR DÉMARRER LE SCAN
    const startScanner = () => {
        if (html5QrcodeScannerRef.current) {
            html5QrcodeScannerRef.current.render(onScanSuccess, onScanFailure);
        }
    };

    // 🔑 FONCTION DE RÉINITIALISATION PROPRE
    const handleReset = () => {
        // 1. Cacher la modale
        setIsModalOpen(false);

        // 2. Réinitialiser l'état du résultat
        setScanResult({
            data: null,
            error: null,
            status: 'prêt'
        });

        // 3. Arrêter le scanner précédent (si actif) et redémarrer
        if (html5QrcodeScannerRef.current) {
            html5QrcodeScannerRef.current.clear().then(() => {
                // Redémarrer le scanner immédiatement après le nettoyage
                // ATTENTION : La configuration est nécessaire ici aussi
                html5QrcodeScannerRef.current = new Html5QrcodeScanner(
                    qrcodeRegionId,
                    scannerConfig, // Utiliser la config définie
                    /* verbose= */ false
                );
                startScanner(); // Redémarre le processus de scan
            }).catch(error => {
                // Si le nettoyage échoue (par exemple, la caméra n'est pas disponible), on essaie juste de redémarrer
                console.error("Échec du nettoyage du scanner. Tentative de redémarrage...", error);
                html5QrcodeScannerRef.current = new Html5QrcodeScanner(
                    qrcodeRegionId,
                    scannerConfig,
                    /* verbose= */ false
                );
                startScanner();
            });
        }
    };

    // ----------------------------------------------------
    // LOGIQUE DE MONTAGE (useEffect)
    // ----------------------------------------------------

    useEffect(() => {
        // 1. Initialiser le scanner lors du montage initial du composant
        html5QrcodeScannerRef.current = new Html5QrcodeScanner(
            qrcodeRegionId,
            scannerConfig,
            /* verbose= */ false
        );

        // 2. Lancer le rendu du scanner
        startScanner();

        // 3. Fonction de nettoyage lors du démontage
        return () => {
            if (html5QrcodeScannerRef.current) {
                html5QrcodeScannerRef.current.clear().catch(error => {
                    console.error("Échec du nettoyage du scanner:", error);
                });
            }
        };
        // Le tableau de dépendances vide garantit que ceci ne s'exécute qu'au montage/démontage
    }, []);

    // Fonction appelée par la bibliothèque lors d'un scan réussi
    const onScanSuccess = (decodedText, decodedResult) => {
        if (decodedText) {
            try {
                JSON.parse(decodedText);

                setScanResult({
                    data: decodedText,
                    error: null,
                    status: 'scanné'
                });

                // Arrêter le scanner après le premier scan réussi
                html5QrcodeScannerRef.current.clear();

                // OUVRE LA MODALE AUTOMATIQUEMENT APRÈS LE SCAN
                setIsModalOpen(true);

            } catch (e) {
                setScanResult({
                    data: null,
                    error: "Format de QR Code invalide. Attendu: JSON.",
                    status: 'erreur'
                });
                // Arrêter le scanner après l'erreur de format
                html5QrcodeScannerRef.current.clear();
            }
        }
    };

    // Fonction appelée par la bibliothèque lors d'un échec de scan ou d'initialisation (inchangée)
    const onScanFailure = (error) => {
        if (error.includes("NotAllowedError") || error.includes("NotFoundError")) {
            setScanResult(prev => ({
                ...prev,
                error: "Accès à la caméra refusé ou caméra non trouvée.",
                status: 'erreur'
            }));
        }
    };

    // 🔑 NOUVELLE FONCTION : Gère l'appel API après confirmation dans la modale
    // const onConfirmRegister = async (payload) => {

    //     console.log("Envoi du payload à Laravel:", payload);

    //     try {
    //         // 🚨 REMPLACEZ PAR VOTRE VRAIE LOGIQUE D'APPEL API
    //         const response = await fetch('http://localhost:8000/api/pointages', { 
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify(payload),
    //         });

    //         if (!response.ok) {
    //             const errorData = await response.json();
    //             console.error("Erreur API:", errorData);
    //             throw new Error(errorData.message || JSON.stringify(errorData.errors) || 'Échec de l\'enregistrement.');
    //         }

    //         alert(`✅ Présence enregistrée pour matricule ${payload.matricule} !`);

    //     } catch (error) {
    //         console.error("Erreur lors de l'enregistrement:", error.message);
    //         alert(`❌ Échec de l'enregistrement: ${error.message}`);
    //     } finally {
    //         // 🔑 QUOI QU'IL ARRIVE, RÉINITIALISER LE SCANNER pour continuer
    //         handleReset();
    //     }
    // };

    // 🔑 NOUVELLE FONCTION : Gère l'appel API après confirmation dans la modale
    const onConfirmRegister = async (payload) => {

        console.log("Envoi du payload à Laravel:", payload);

        try {
            // 🚨 REMPLACEZ PAR VOTRE VRAIE LOGIQUE D'APPEL API
            const response = await fetch('http://localhost:8000/api/pointages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorData = await response.json();

                // 🔑 AJOUT DE LA LOGIQUE DE GESTION DES CODES D'ERREUR SPÉCIFIQUES
                let errorMessage = 'Échec de l\'enregistrement.';

                if (response.status === 409) {
                    // Code 409: Conflit (Double pointage détecté par Laravel)
                    errorMessage = errorData.message || `Erreur 409 : Double pointage pour la matière ${payload.matiere}.`;
                    // Affichage d'une alerte plus visible pour le double pointage
                    alert(`⚠️ ATTENTION - Double Pointage !\n\n${errorMessage}`);

                } else if (response.status === 422 && errorData.errors) {
                    // Code 422: Erreur de validation (Laravel envoie souvent les erreurs dans 'errors')
                    const validationErrors = Object.values(errorData.errors).flat().join('\n');
                    errorMessage = `Erreurs de validation:\n${validationErrors}`;

                } else {
                    // Autres erreurs (e.g., 500 Server Error)
                    errorMessage = errorData.message || JSON.stringify(errorData.errors) || errorMessage;
                }

                console.error("Erreur API:", errorMessage);

                // Si l'erreur est déjà traitée par une alerte spécifique (409), ne pas doubler l'alerte
                if (response.status !== 409) {
                    throw new Error(errorMessage);
                }

            } else {
                // Succès (Code 201)
                alert(`✅ Présence enregistrée pour matricule ${payload.matricule} !`);
            }

        } catch (error) {
            // Gestion des erreurs réseau ou des erreurs lancées (e.g., par 'throw new Error(errorMessage)')
            console.error("Erreur lors de l'enregistrement:", error.message);
            alert(`❌ Échec de l'enregistrement: ${error.message}`);
        } finally {
            // 🔑 QUOI QU'IL ARRIVE, RÉINITIALISER LE SCANNER pour continuer
            handleReset();
        }
    };


    const handleRegister = () => {
        if (scanResult.data) {
            setIsModalOpen(true);
        }
    };

    return (
        <div className="p-6 bg-white rounded-2xl shadow-xl border border-gray-100 max-w-lg mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center mb-6">
                <QrCode className="w-6 h-6 mr-3 text-indigo-600" />
                Terminal de scan de présence
            </h2>

            {/* Afficheur du Scanner */}
            <div id={qrcodeRegionId} className="w-full mx-auto" style={{ maxWidth: '360px' }}>
                {/* La bibliothèque va insérer la vidéo et les contrôles ici */}
            </div>

            {/* Affichage des résultats */}
            <div className="mt-6 p-4 border-t pt-6 border-gray-200">
                <p className="font-semibold text-gray-700 mb-2">Statut du scan :</p>

                {/* Affichage d'Erreur */}
                {scanResult.error && (
                    <div className="flex items-center text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                        <AlertTriangle className="w-5 h-5 mr-3" />
                        <span className="text-sm font-medium">{scanResult.error}</span>
                    </div>
                )}

                {/* Affichage du Succès et Actions */}
                {scanResult.data ? (
                    <div className="text-green-600 bg-green-50 p-3 rounded-lg border border-green-200">
                        <div className="flex items-center mb-2">
                            <CheckCircle className="w-5 h-5 mr-3" />
                            <span className="text-md font-bold">QR Code lu avec succès! </span>
                        </div>
                        <p className="text-sm font-mono break-all bg-white p-2 rounded">
                            **Données :** {scanResult.data}
                        </p>

                        <div className="flex justify-between mt-4 space-x-2">
                            <button
                                onClick={handleRegister}
                                className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
                                disabled={isModalOpen}
                            >
                                Enregistrer la présence
                            </button>
                            <button
                                onClick={handleReset}
                                className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 transition flex items-center justify-center"
                            >
                                <RotateCcw className="w-4 h-4 mr-1" /> Nouveau Scan
                            </button>
                        </div>
                    </div>
                ) : !scanResult.error && (
                    <p className="text-gray-500 text-sm">
                        {scanResult.status === 'prêt' ? "Démarrage de la caméra..." : "Scan en cours... Alignez un QR code."}
                    </p>
                )}
            </div>

            {/* 🔑 Insertion de la Modale */}
            {/* La modale appelle handleReset dans onClose, et onConfirmRegister appelle handleReset dans son finally{} */}
            {scanResult.data && (
                <ConfirmationModal
                    isOpen={isModalOpen}
                    onClose={handleReset} // ⬅️ Utilise la nouvelle fonction de reset
                    scanData={scanResult.data}
                    onConfirmRegister={onConfirmRegister}
                    filters={filters}
                    selectedEdt={selectedEdt}
                />
            )}
        </div>
    );
};

export default QRCodeScanner;