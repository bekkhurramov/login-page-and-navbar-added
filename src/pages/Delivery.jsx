import React, { useState } from "react";
import { deliveries } from '../data/data.js';
import Sidebar from "../components/Sidebar.jsx";
import Pagination from "@mui/material/Pagination";

export default function Delivery({ isDark, setIsDark }) {
    const [data, setData] = useState("");
    const [status, setStatus] = useState("all");

    const [hozirgiPage, setHozirgiPage] = useState(1);
    const [korinadiganData, setKorinadiganData] = useState(6);

    const res = deliveries.filter((search) => {
        if (status === "id") return search.id.toString().includes(data);
        if (status === "jonatuvchi") return search.jonatuvchi.toLowerCase().includes(data.toLowerCase());
        if (status === "person") return search.qabul_qiluvchi.toLowerCase().includes(data.toLowerCase());
        if (status === "all") {
            return (
                search.id.toString().includes(data) ||
                search.jonatuvchi.toLowerCase().includes(data.toLowerCase()) ||
                search.qabul_qiluvchi.toLowerCase().includes(data.toLowerCase())
            );
        }
        return true;
    });

    const nextPage = hozirgiPage * korinadiganData;
    const firstPage = nextPage - korinadiganData;
    const currentItems = res.slice(firstPage, nextPage);

    let jamiBetlar = parseInt(res.length / korinadiganData);
    if (res.length % korinadiganData > 0) jamiBetlar += 1;

    function handlePageChange(event, value) {
        setHozirgiPage(value);
    }

    function searchdelivers(e) {
        setData(e.target.value);
        setHozirgiPage(1);
    }

    function filterStatus(e) {
        setStatus(e.target.value);
        setHozirgiPage(1);
    }

    const getStatusStyle = (status) => {
        if (status === "Yetkazilgan") return "bg-[#ECFDF5] text-[#059669]";
        if (status === "Yo'lda") return "bg-[#EFF6FF] text-[#2563EB]";
        if (status === "Bekor qilingan") return "bg-[#FEF2F2] text-[#DC2626]";
        if (status === "Tayyorlanmoqda") return "bg-[#FFFBEB] text-[#D97706]";
        return "bg-gray-100 text-gray-500";
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar isDark={isDark} setIsDark={setIsDark} />
            <div className="card-secondary px-[32px] pb-[20px] flex-1">
                <p className="text-primary font-bold text-[30px] mt-[32px]">Yetkazib berish</p>
                <div className="flex justify-between">
                    <div>
                        <p className="text-secondary font-normal text-[16px]">
                            Barcha mahsulot yetkazib berishlarini kuzatib boring.
                        </p>
                    </div>
                    <div className="flex gap-[11px] mt-[-18px]">
                        <div className="flex gap-[11px]">
                            <div className="relative flex items-center">
                                <select className="select-theme appearance-none pr-[40px] pl-[36px] py-[10px] text-[14px] font-bold outline-none cursor-pointer z-10 rounded-[8px] border">
                                    <option>Oxirgi 30 kun</option>
                                    <option>Oxirgi 7 kun</option>
                                    <option>Bugun</option>
                                </select>
                                <img src="/vector.svg" alt="vector" className="absolute right-[20px] pointer-events-none z-20" />
                                <img className="absolute left-[10px] pointer-events-none z-20" src="/Icon.svg" alt=""/>
                            </div>
                        </div>
                        <div>
                            <div className="flex gap-[10px] py-[10px] px-[20px] hover:cursor-not-allowed items-center hover:bg-blue-800 bg-[#135BEC] rounded-[8px]">
                                <img src="/plus.svg" alt="vector" />
                                <p className="font-bold text-[14px] text-white">Yangi yetkazib be…</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card p-[25px] rounded-[12px] mt-[32px] border">
                    <p className="text-primary text-[20px] font-bold">Barcha yetkazib berishlar</p>

                    <div className="flex gap-[14px] mt-[24px] mb-[24px]">
                        <div className="relative flex-1">
                            <img className="absolute mt-[12px] ml-[12px]" src="/searchc.svg" alt="search" />
                            <input
                                onChange={searchdelivers}
                                className="input-theme w-full py-[11px] pl-[41px] pr-[20px] text-[16px] font-normal rounded-[8px] outline-none border"
                                type="text"
                                placeholder="ID, diler, do'kon qidirish...."
                            />
                        </div>
                        <select onChange={filterStatus} className="select-theme py-[10px] px-[20px] border rounded-[8px] items-center outline-none">
                            <option value="all">Filter</option>
                            <option value="id">id</option>
                            <option value="jonatuvchi">name</option>
                            <option value="person">person</option>
                        </select>
                        <button className="hover:cursor-not-allowed py-[9px] px-[15px] flex gap-[8px] border border-theme rounded-[8px] items-center input-theme">
                            <img src="/topkursatkich.svg" alt="" /> Saralash
                        </button>
                    </div>

                    <div className="grid grid-cols-7 gap-4 border-b border-theme pb-[12px] px-[10px]">
                        <p className="text-secondary text-[12px] font-semibold">YETKAZIB BERISH ID</p>
                        <p className="text-secondary text-[12px] font-semibold">SANA</p>
                        <p className="text-secondary text-[12px] font-semibold">JO'NATUVCHI</p>
                        <p className="text-secondary text-[12px] font-semibold">QABUL QILUVCHI</p>
                        <p className="text-secondary text-[12px] font-semibold">MAHSULOTLAR</p>
                        <p className="text-secondary text-[12px] font-semibold">MIQDORI</p>
                        <p className="text-secondary text-[12px] font-semibold">STATUS</p>
                    </div>

                    <div className="mt-[10px] max-h-[380px] overflow-y-auto no-scrollbar">
                        {currentItems.map((item) => (
                            <div key={item.id} className="row-hover grid grid-cols-7 gap-4 py-[14px] px-[10px] items-center border-b border-theme">
                                <p className="text-primary text-[14px] font-medium">{item.id}</p>
                                <p className="text-secondary text-[14px]">{item.sana}</p>
                                <p className="text-primary text-[14px] font-semibold">{item.jonatuvchi}</p>
                                <p className="text-secondary text-[14px]">{item.qabul_qiluvchi}</p>
                                <p className="text-secondary text-[14px] truncate" title={item.mahsulotlar}>{item.mahsulotlar}</p>
                                <p className="text-primary text-[14px] font-bold ml-[10px]">{item.miqdori}</p>
                                <div>
                                    <div className={`inline-block px-[10px] py-[4px] rounded-full ${getStatusStyle(item.status)}`}>
                                        <p className="text-[12px] font-medium mr-[15px]">{item.status}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-between items-center mt-6 pt-5 border-t border-theme">
                        <p className="text-secondary text-[14px] font-medium">

                        </p>
                        <Pagination
                            count={jamiBetlar}
                            page={hozirgiPage}
                            onChange={handlePageChange}
                            shape="rounded"
                            color="primary"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}