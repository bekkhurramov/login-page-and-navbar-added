import React from 'react';
import Sidebar from '../components/Sidebar.jsx';

export default function NotFound({ isDark, setIsDark }) {
    return (
        <div className="flex min-h-screen card-secondary">
            <Sidebar isDark={isDark} setIsDark={setIsDark} />
            <div className="flex-1 flex flex-col items-center justify-center">
                <p className="text-4xl font-black text-primary">Page topilmadi</p>
                <p className="text-secondary mt-[20px]">Siz izlayotgan sahifa hali mavjud emas.</p>
            </div>
        </div>
    );
}