import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'; 
import Dashboard from "../Delegue/dashboard/dashboard";

const API_BASE_URL = "http://127.0.0.1:8000/api"; 
// **********************************************

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false); 
    const [error, setError] = useState(null); 

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null); 

        try {
            // Appel à l'API Laravel
            const response = await axios.post(`${API_BASE_URL}/login`, {
                email,
                password,
            });

            // Gérer la réponse 200 (Connexion réussie et Confirmé)
            if (response.status === 200 && response.data.status === 'Confirmé') {
                const userData = response.data;
                console.log("Connexion réussie:", userData);
                
                // 1. Stocker les infos utilisateur (Local Storage est commun pour les APIs sans session)
                localStorage.setItem('user', JSON.stringify(userData.user));
                localStorage.setItem('user_role', userData.role);

                // 2. Rediriger vers la page d'accueil ou tableau de bord
                navigate("/delegue/presence"); 

				if (userData.role === 'DELEGUE') {
					navigate("/delegue/presence");
				} else if (userData.role === 'ENSEIGNANT') {
					navigate("/prof/dashboard");
				} 
            }

        } catch (err) {
            // Gérer les erreurs de l'API (codes 401 ou 403)
            if (err.response) {
                const apiError = err.response.data;
                const statusCode = err.response.status;

                if (statusCode === 401) {
                    setError("Identifiants invalides. Veuillez vérifier votre email et mot de passe.");
                } else if (statusCode === 403) {
                    // Gérer les statuts 'En attente', 'Refusé', 'Désactivé'
                    setError(apiError.message || "Accès refusé. Statut du compte non autorisé.");
                } else {
                    setError("Une erreur inattendue est survenue lors de la connexion.");
                }
            } else {
                // Erreur réseau ou serveur non joignable
                setError("Impossible de contacter le serveur. Veuillez vérifier votre connexion.");
            }
            console.error("Erreur de connexion:", err);
        } finally {
            setLoading(false);
        }
    };

    const toInscription = (e) => {
        e.preventDefault(); // Empêcher la navigation par défaut du <a>
        navigate("/inscription");
    }

    return (
        <div className="flex items-center justify-center lg:mt-20">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* ... (Effets de fond Tailwind) */}
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
            </div>
            
            <form
                onSubmit={handleSubmit}
                className="relative bg-white p-10 rounded-2xl shadow-xl w-full max-w-md flex flex-col items-center border border-gray-100"
            >
                {/* ... (Logo et titre) */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                     <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                     </svg>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1">
                    PrésenceApp
                </h1>
                <p className="text-gray-500 text-sm mb-8">Gérez vos présences en toute simplicité</p>
                
                <h2 className="text-2xl font-bold mb-8 text-gray-800 self-center">Connexion</h2>

                {/* Affichage des erreurs de l'API */}
                {error && (
                    <div className="mb-4 w-full p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm font-medium">
                        {error}
                    </div>
                )}
                
                {/* Champ Email */}
                <div className="mb-5 w-full">
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="vous@exemple.com"
                            className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            required
                        />
                    </div>
                </div>
                
                {/* Champ Mot de passe */}
                <div className="mb-6 w-full">
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full pl-11 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    <div className="mt-2 text-right">
                        <a href="/forgot-password" className="text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline">
                            Mot de passe oublié ?
                        </a>
                    </div>
                </div>
                
                {/* Bouton de soumission avec état de chargement */}
                <button
                    type="submit"
                    disabled={loading} // Désactiver le bouton pendant le chargement
                    className={`w-full text-white py-3 rounded-xl transition font-semibold shadow-lg transform ${
                        loading 
                            ? 'bg-gray-400 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 hover:-translate-y-0.5 shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40'
                    }`}
                >
                    {loading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Connexion en cours...
                        </span>
                    ) : (
                        'Se connecter'
                    )}
                </button>
                
                <div className="mt-6 w-full text-center">
                    <span className="text-gray-600 text-sm">Pas encore de compte ? </span>
                    <a href="#" onClick={toInscription} className="text-blue-600 hover:text-blue-700 text-sm font-semibold hover:underline">
                        Créer un compte
                    </a>
                </div>
            </form>
        </div>
    );
};

export default Login;