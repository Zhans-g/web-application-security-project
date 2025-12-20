import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

import HomePage from "./pages/HomePages.jsx"; 
import ServicesPage from "./pages/ServicePage.jsx";
import ModelsPage from "./pages/ModelsPage.jsx";
import AboutUsPage from "./pages/AboutUsPage.jsx";
import NewsPage from "./pages/NewsPage.jsx";
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

function App() {
    return (
        <Router>
            <Header />
            <main className="min-h-screen pt-16">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/models" element={<ModelsPage />} />
                    <Route path="/about-us" element={<AboutUsPage />} />
                    <Route path="/news" element={<NewsPage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/profile/:id" element={<ProfilePage />} />
                </Routes>
            </main>
            <Footer />
        </Router>
    );
}

export default App;