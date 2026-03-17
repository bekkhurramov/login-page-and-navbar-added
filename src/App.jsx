import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import DealersPage from './pages/Dealler.jsx';
import NotFound from './pages/NoutFound.jsx';
import Delivery from "./pages/Delivery.jsx";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Home />} />
            <Route path="/dealers" element={<DealersPage />} />
            <Route path="/deleviry" element={<Delivery />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}