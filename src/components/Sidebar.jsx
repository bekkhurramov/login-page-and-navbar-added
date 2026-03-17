import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="w-[280px] bg-white p-[24px]">

            <div className="flex items-center gap-[12px] mb-[40px] pl-[8px]">
                <img src="/DMCIcon.svg" alt="DMC Icon" className="w-[32px] h-[32px]" />
                <p className="font-bold text-[20px] text-[#1A202C]">DMS Portal</p>
            </div>

            <div className="flex flex-col gap-[8px] flex-1">
                <Link
                    to="*"
                    className={`flex items-center gap-[12px] p-[12px] rounded-[12px] font-semibold ${
                        isActive('/dashboard') || isActive('/')
                            ? 'bg-[#EFF6FF] text-[#135BEC]'
                            : 'bg-white text-[#475569] hover:bg-[#EFF6FF]'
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
                            : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]'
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
                            : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]'
                    }`}
                >
                    <img src="/dillerlar.svg" alt="inventory" />
                    <p className="text-[14px]">Ombor va inventarizatsiya</p>
                </Link>

                <Link to="/shops" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/market.svg" alt="shops" />
                    <p className="text-[14px]">Do'konlar</p>
                </Link>

                <Link to="/sales" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/qulyozma.svg" alt="sales" />
                    <p className="text-[14px]">Savdo va to'lovlar</p>
                </Link>

                <Link to="/reports" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/reports.svg" alt="reports" />
                    <p className="text-[14px]">Hisobotlar</p>
                </Link>

                <Link to="/admin" className="flex items-center gap-[12px] p-[12px] rounded-[12px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/admin.svg" alt="admin" />
                    <p className="text-[14px]">Admin</p>
                </Link>
            </div>

            <div className="mt-[300px]">
                <Link to="/settings" className="flex items-center gap-[15px] p-[10px] rounded-[8px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC]">
                    <img src="/sozlamalar.svg" alt="settings" />
                    <p className="text-[14px] font-medium">Sozlamalar</p>
                </Link>
                <Link to="/logout" className="flex items-center gap-[15px] p-[10px] rounded-[8px] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#135BEC] mt-[10px] font-medium">
                    <img src="/logout.svg" alt="logout" />
                    <p className="text-[14px] font-medium">Chiqish</p>
                </Link>
            </div>
        </div>
    );
}