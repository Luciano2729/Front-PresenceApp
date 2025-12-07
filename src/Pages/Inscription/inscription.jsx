import React, { useState } from "react";
import { User, Mail, Lock, CreditCard, Eye, EyeOff, UserPlus } from "lucide-react";
import Login from "../Login/Login";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";

const Inscription = () => {
    const [form, setForm] = useState({
        nom: "",
        prenom: "",
        email: "",
        matricule: "",
        password: "",
        confirmPassword: "",
        type: "ENSEIGNANT"
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (e.target.name === "confirmPassword" || e.target.name === "password") {
            const pwd = e.target.name === "password" ? e.target.value : form.password;
            const confirmPwd = e.target.name === "confirmPassword" ? e.target.value : form.confirmPassword;
            if (pwd !== confirmPwd) {
                setError("Les mots de passe ne correspondent pas.");
            } else {
                setError("");
            }
        }
    };

    const toConnexion = () => {
		navigate("/");
	}

    // Désactive le bouton seulement si email, matricule, password ou confirmPassword sont vides ou erreur
    const isFormValid = 
      form.email.trim() !== "" &&
      form.matricule.trim() !== "" &&
      form.password.trim() !== "" &&
      form.confirmPassword.trim() !== "" 

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) {
            setError("Les mots de passe ne correspondent pas.");
            return;
        }
        setError("");
        setLoading(true);
        const payload = {
            nom: form.nom,
            prenom: form.prenom,
            email: form.email,
            role: form.type === "ENSEIGNANT" ? "ENSEIGNANT" : "DELEGUE",
            matricule: form.matricule,
            password: form.password,
        };
        try {
            const res = await fetch("http://localhost:8000/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (res.ok) {
                toast.success("Inscription réussie !");
                setForm({
                    nom: "",
                    prenom: "",
                    email: "",
                    matricule: "",
                    password: "",
                    confirmPassword: "",
                    type: "ENSEIGNANT"
                });
                setTimeout(() => {
                    navigate("/");
                }, 1500);
            } else {
                const data = await res.json();
                setError(data.message || "Erreur lors de l'inscription");
            }
        } catch (err) {
            setError("E-mail ou matricule déjà utilisé.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center">
            <div className="flex w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden m-0 lg:m-6">
                {/* Section Image Gauche */}
                <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-500 to-blue-700 p-12 flex-col justify-center items-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
                    </div>

                    <div className="relative z-10 text-center">
                        <div className="w-24 h-24 bg-white bg-opacity-20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-6 mx-auto shadow-xl">
                            <UserPlus className="w-12 h-12" />
                        </div>

                        <h1 className="text-4xl font-bold mb-4">Bienvenue !</h1>
                        <p className="text-lg text-blue-100 mb-8">
                            Rejoignez PrésenceApp et simplifiez la gestion de vos présences
                        </p>

                        <div className="space-y-4 text-left">
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Suivi en temps réel</h3>
                                    <p className="text-blue-100 text-sm">Suivez vos présences instantanément</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Interface intuitive</h3>
                                    <p className="text-blue-100 text-sm">Simple et facile à utiliser</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Données sécurisées</h3>
                                    <p className="text-blue-100 text-sm">Vos informations protégées</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section Formulaire Droite */}
                <div className="w-full lg:w-1/2 p-8">
                    <div className="max-w-lg mx-auto">
                        <div className="text-center mb-8">
                            <div className="lg:hidden w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                                <UserPlus className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">Créer un compte</h2>
                            {/* <p className="text-gray-500">Remplissez vos informations pour commencer</p> */}
                        </div>

                        <div className="space-y-4">
                            {/* Type d'utilisateur */}
                            <div>
                                {/* <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Type
                </label> */}
                                <select
                                    name="type"
                                    value={form.type}
                                    onChange={handleChange}
                                    className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                    required
                                >
                                    <option value="ENSEIGNANT">Enseignant</option>
                                    <option value="DELEGUE">Délégué</option>
                                </select>
                            </div>

                            {/* Nom */}
                            <div>
                                {/* <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Nom
                </label> */}
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        name="nom"
                                        placeholder="Votre nom"
                                        value={form.nom}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Prénom */}
                            <div>
                                {/* <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Prénom
                </label> */}
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        name="prenom"
                                        placeholder="Votre prénom"
                                        value={form.prenom}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                {/* <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Adresse e-mail
                </label> */}
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="vous@exemple.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                    />
                                </div>
                            </div>


                            {/* Matricule */}
                            <div>
                                {/* <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Matricule
                </label> */}
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        name="matricule"
                                        placeholder="Votre matricule ou code"
                                        value={form.matricule}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Mot de passe */}
                            <div>
                                {/* <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Mot de passe
                </label> */}
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Mot de passe"
                                        value={form.password}
                                        onChange={handleChange}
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
                            </div>

                            {/* Confirmation mot de passe */}
                            <div>
                                {/* <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Confirmation du mot de passe
                </label> */}
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        placeholder="Confirmer le mot de passe"
                                        value={form.confirmPassword}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                                    >
                                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="text-red-500 text-sm mb-2 text-center">{error}</div>
                            )}

                            {/* Bouton */}
                            <button
                                onClick={handleSubmit}
                                className="w-full bg-gradient-to-r cursor-pointer from-blue-500 to-blue-600 text-white py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transform hover:-translate-y-0.5 mt-2 flex items-center justify-center"
                                disabled={!isFormValid || loading}
                            >
                                {loading ? (
                                    <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                                    </svg>
                                ) : null}
                                Créer mon compte
                            </button>

                            {/* Lien connexion */}
                            <div className="text-center mt-6">
                                <span className="text-gray-600 text-sm">Déjà un compte ? </span>
                                <a href="" onClick={toConnexion} className="text-blue-600 hover:text-blue-700 text-sm font-semibold hover:underline">
                                    Se connecter
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Toaster />
        </div>
    );
};

export default Inscription;