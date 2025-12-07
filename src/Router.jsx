import React from 'react'
import Accueil from './Pages/Accueil/Accueil'
import Login from './Pages/Login/Login'
import Inscription from './Pages/Inscription/inscription'
import DashboardDelegue from './Pages/Delegue/dashboard/dashboard'
import Presence from './Pages/Delegue/presence/presence'
import Profil from './Pages/Delegue/profil/profil'
import DashboardProf from './Pages/Prof/dashboard/dashboard'
import ProfilProf from './Pages/Prof/profil/profil'
import PresenceProf from './Pages/Prof/presence/presence'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const Router = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
        <Route path='/accueil' element={<Accueil />}></Route>
        <Route path='/' element={<Login />}></Route>
        <Route path='/inscription' element={<Inscription />}></Route>

        {/* Routes pour Délégué */}
        <Route path='/delegue/dashboard' element={<DashboardDelegue />}></Route>
        <Route path='/delegue/presence' element={<Presence />}></Route>
        <Route path='/delegue/profil' element={<Profil />}></Route>

        {/* Routes pour Enseignant */}
        <Route path='/prof/dashboard' element={<DashboardProf />}></Route>
        <Route path='/prof/presence' element={<PresenceProf />}></Route>
        <Route path='/prof/profil' element={<ProfilProf />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Router