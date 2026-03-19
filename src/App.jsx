import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import Home from './pages/Home.jsx';
import DealersPage from './pages/Dealler.jsx';
import Delivery from "./pages/Delivery.jsx";
import NotFound from './pages/NoutFound.jsx';

const GlobalStyle = createGlobalStyle`
    body { background-color: ${(props) => props.theme.bgMain}; color: ${(props) => props.theme.textPrimary}; }
    .card { background-color: ${(props) => props.theme.cardBg} !important; border-color: ${(props) => props.theme.border} !important; }
    .card-secondary { background-color: ${(props) => props.theme.cardSecondary} !important; }
    .sidebar { background-color: ${(props) => props.theme.cardBg} !important; }
    .text-primary { color: ${(props) => props.theme.textPrimary} !important; }
    .text-secondary { color: ${(props) => props.theme.textSecondary} !important; }
    .border-theme { border-color: ${(props) => props.theme.border} !important; }
    .input-theme { background-color: ${(props) => props.theme.cardBg} !important; color: ${(props) => props.theme.textPrimary} !important; border-color: ${(props) => props.theme.border} !important; }
    .select-theme { background-color: ${(props) => props.theme.cardBg} !important; color: ${(props) => props.theme.textSecondary} !important; border-color: ${(props) => props.theme.border} !important; }
    .table-header { background-color: ${(props) => props.theme.tableHeader} !important; }
    .row-hover:hover { background-color: ${(props) => props.theme.rowHover} !important; }
`;

export default function App() {
    const [isDark, setIsDark] = useState(false);

    const theme = {
        bgMain:        isDark ? '#0F172A' : '#F8F9FB',
        cardBg:        isDark ? '#1E293B' : '#FFFFFF',
        cardSecondary: isDark ? '#1E293B' : '#F6F6F8',
        tableHeader:   isDark ? '#0F172A' : '#F9FAFC',
        textPrimary:   isDark ? '#F1F5F9' : '#111827',
        textSecondary: isDark ? '#94A3B8' : '#6B7280',
        border:        isDark ? '#334155' : '#E5E7EB',
        rowHover:      isDark ? '#273548' : '#F9FAFC',
    };

    return (
        <ThemeProvider theme={theme}>
            <GlobalStyle />
            <Routes>
                <Route path="/" element={<Home isDark={isDark} setIsDark={setIsDark} />} />
                <Route path="/dashboard" element={<Home isDark={isDark} setIsDark={setIsDark} />} />
                <Route path="/dealers" element={<DealersPage isDark={isDark} setIsDark={setIsDark} />} />
                <Route path="/deleviry" element={<Delivery isDark={isDark} setIsDark={setIsDark} />} />
                <Route path="*" element={<NotFound isDark={isDark} setIsDark={setIsDark} />} />
            </Routes>
        </ThemeProvider>
    );
}