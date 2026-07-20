import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
// LOGIN IMPORT
import Login from './Pages/Login/Login'

import Header from './Components/Header'
import Sidebar from './Components/Sidebar'

import WReality_Add from './Pages/WorkfitReality/WReality_Add'
import WReality from './Pages/WorkfitReality/WReality'
import WReality_View from './Pages/WorkfitReality/WReality_View'
import WReality_Edit from './Pages/WorkfitReality/WReality_Edit'

import Demo from './Pages/Demo/Demo'
import Demo_add from './Pages/Demo/Demo_add'
import Demo_edit from './Pages/Demo/Demo_edit'
import Demo_view from './Pages/Demo/Demo_view'

import Test_add from './Pages/Test/Test_add'


import Kcozm_edit from './Pages/Test/Kcozm_edit'
import Kcozm_view from './Pages/Test/Kcozm_view'
import Kcozm_list from './Pages/Test/Kcozm_list'


import Kcozm_img_add from './Pages/Kcozmimgimplement/Kcozm_img_add'
import Kcozm_img from './Pages/Kcozmimgimplement/Kcozm_img'
import Kcozm_img_edit from './Pages/Kcozmimgimplement/Kcozm_img_edit'
import Kcozm_img_view from './Pages/Kcozmimgimplement/Kcozm_img_view'
import Contact_add from './Pages/Contactjsonthird/Contact_add'
import Contact_list from './Pages/Contactjsonthird/Contact_list'
import Contact_edit from './Pages/Contactjsonthird/Contact_edit'
import Contact_view from './Pages/Contactjsonthird/Contact_view'






function App() {

  // AUTH STATE — localStorage se read karega, refresh pe bhi login rahega
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('workfit_admin_auth') === 'true'
  })

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev)
  }

  // LOGIN HANDLER
  const handleLogin = () => {
    localStorage.setItem('workfit_admin_auth', 'true')
    setIsLoggedIn(true)
  }

  // LOGOUT HANDLER
  const handleLogout = () => {
    localStorage.removeItem('workfit_admin_auth')
    setIsLoggedIn(false)
  }

  // AGAR LOGIN NAHI HAI TOH SIRF LOGIN PAGE DIKHEGA
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  // LOGIN HAI TOH PURA ADMIN PANEL DIKHEGA
  return (
    <BrowserRouter>
      <Header isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} onLogout={handleLogout} />
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>

       
        {/* Team / Reality */}
        <Route path='/team' element={<WReality />} />
        <Route path='/team-create' element={<WReality_Add />} />
        <Route path='/team-view/:id' element={<WReality_View />} />
        <Route path='/team-edit/:id' element={<WReality_Edit />} />



        {/* Demo */}
        <Route path="/demo" element={<Demo/>} />
        <Route path="/demo-create" element={<Demo_add />} />
        <Route path="/demo-edit/:id" element={<Demo_edit />} />
        <Route path="/demo-view/:id" element={<Demo_view />} />
        
        {/* Test */}
       
         <Route path="/test-add" element={<Test_add/>} />

        <Route path="/kcozm-list" element={<Kcozm_list/>} />
        <Route path="/kcozm-edit/:id" element={<Kcozm_edit/>} />
        <Route path="/kcozm-view/:id" element={<Kcozm_view/>} />


        {/* Kcozm img implement*/}
        <Route path="/kcozm-img" element={<Kcozm_img/>} />
        <Route path="/kcozm-img-add" element={<Kcozm_img_add/>} />
        <Route path="/kcozm-img-edit/:id" element={<Kcozm_img_edit/>} />
        <Route path="/kcozm-img-view/:id" element={<Kcozm_img_view/>} />


        {/* Kcozm img implement*/}
        <Route path="/contact-add" element={<Contact_add/>} />
        <Route path="/contact-list" element={<Contact_list/>} />
         <Route path="/contact-edit/:id" element={<Contact_edit/>} />
          <Route path="/contact-view/:id" element={<Contact_view/>} />
        
    
      </Routes>
    </BrowserRouter>
  )
}

export default App