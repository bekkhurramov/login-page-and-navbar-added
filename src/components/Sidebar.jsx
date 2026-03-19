import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar({ isDark, setIsDark }) {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="sidebar w-[280px] p-[24px] min-h-screen">

            <div className="flex items-center gap-[12px] mb-[40px] pl-[8px]">
                <img src="/DMCIcon.svg" alt="DMC Icon" className="w-[32px] h-[32px]" />
                <p className="text-primary font-bold text-[20px]">DMS Portal</p>
            </div>

            <div className="flex flex-col gap-[8px] flex-1">
                <Link
                    to="*"
                    className={`flex items-center hover:cursor-not-allowed gap-[12px] p-[12px] rounded-[12px] font-semibold ${
                        isActive('*') || isActive('*')
                            ? 'bg-[#EFF6FF] text-[#135BEC]'
                            : 'text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]'
                    }`}
                >
                    <img src="/Dashboard.svg" alt="dashboard" />
                    <p className="text-[14px]">Dashboard</p>
                </Link>

                <Link
                    to="/dealers"
                    className={`flex items-center gap-[12px] p-[12px] rounded-[12px] ${
                        isActive('/dealers')
                            ? 'bg-[#EFF6FF] text-[#135BEC]'
                            : 'text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]'
                    }`}
                >
                    <img src="/dashboard-one.svg" alt="dealers" />
                    <p className="text-[14px]">Dillerlar</p>
                </Link>

                <Link
                    to="/deleviry"
                    className={`flex items-center gap-[12px] p-[12px] rounded-[12px] ${
                        isActive('/deleviry')
                            ? 'bg-[#EFF6FF] text-[#135BEC]'
                            : 'text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]'
                    }`}
                >
                    <img src="/dillerlar.svg" alt="inventory" />
                    <p className="text-[14px]">Ombor va inventarizatsiya</p>
                </Link>

                <Link to="/shops" className="flex hover:cursor-not-allowed items-center gap-[12px] p-[12px] rounded-[12px] text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/market.svg" alt="shops" />
                    <p className="text-[14px]">Do'konlar</p>
                </Link>

                <Link to="/deleviry" className="flex hover:cursor-not-allowed items-center gap-[12px] p-[12px] rounded-[12px] text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/qulyozma.svg" alt="sales" />
                    <p className="text-[14px]">Savdo va to'lovlar</p>
                </Link>

                <Link to="/reports" className="flex hover:cursor-not-allowed items-center gap-[12px] p-[12px] rounded-[12px] text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/reports.svg" alt="reports" />
                    <p className="text-[14px]">Hisobotlar</p>
                </Link>

                <Link to="/admin" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/admin.svg" alt="admin" />
                    <p className="text-[14px]">Admin</p>
                </Link>

                {/* THEME TOGGLE */}
                <div className="flex items-center gap-[8px] p-[12px]">
                    <p
                        onClick={() => setIsDark(false)}
                        className={`text-[14px] cursor-pointer px-[12px] py-[6px] rounded-[8px] font-medium ${
                            !isDark
                                ? 'bg-[#EFF6FF] text-[#135BEC]'
                                : 'text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]'
                        }`}
                    >
                        Light
                    </p>
                    <p
                        onClick={() => setIsDark(true)}
                        className={`text-[14px] cursor-pointer px-[12px] py-[6px] rounded-[8px] font-medium ${
                            isDark
                                ? 'bg-[#1E293B] text-white border border-[#334155]'
                                : 'text-secondary hover:bg-[#1E293B] hover:text-white'
                        }`}
                    >
                        Dark
                    </p>
                </div>
            </div>

            <div className="mt-[300px]">
                <Link to="/settings" className="flex items-center hover:cursor-not-allowed gap-[15px] p-[10px] rounded-[8px] text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/sozlamalar.svg" alt="settings" />
                    <p className="text-[14px] font-medium">Sozlamalar</p>
                </Link>
                <Link to="/logout" className="flex items-center hover:cursor-not-allowed gap-[15px] p-[10px] rounded-[8px] text-secondary hover:bg-[#EFF6FF] hover:text-[#135BEC] mt-[10px] font-medium">
                    <img src="/logout.svg" alt="logout" />
                    <p className="text-[14px] font-medium">Chiqish</p>
                </Link>
            </div>
        </div>
    );
}