import { useState } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import { initialDealers } from "../data/data.js";
import Pagination from "@mui/material/Pagination";

export default function Dealer({ isDark, setIsDark }) {
    const [dealersList, setDealersList] = useState(initialDealers);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusVal, setStatusVal] = useState("Barchasi");
    const [manzilVal, setManzilVal] = useState("Barchasi");

    const [hozirgiPage, setHozirgiPage] = useState(1);
    const [korinadiganData, setKorinadiganData] = useState(5);

    const res = dealersList.filter((item) => {
        let matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.person.toLowerCase().includes(searchQuery.toLowerCase());
        let matchesStatus = statusVal === "Barchasi" || item.status === statusVal;
        let matchesManzil = manzilVal === "Barchasi" || item.address === manzilVal;
        return matchesSearch && matchesStatus && matchesManzil;
    });

    const nextPage = hozirgiPage * korinadiganData;
    const firstPage = nextPage - korinadiganData;
    const currentItems = res.slice(firstPage, nextPage);

    let jamiBetlar = parseInt(res.length / korinadiganData);
    if (res.length % korinadiganData > 0) jamiBetlar += 1;

    function searchDealers(e) {
        setSearchQuery(e.target.value);
        setHozirgiPage(1);
    }

    function filterStatus(e) {
        setStatusVal(e.target.value);
        setHozirgiPage(1);
    }

    function filterManzil(e) {
        setManzilVal(e.target.value);
        setHozirgiPage(1);
    }

    function deleteProduct(id) {
        const result = dealersList.filter(value => value.id !== id);
        setDealersList(result);
    }

    function handlePageChange(event, value) {
        setHozirgiPage(value);
    }

    return (
        <div className="flex min-h-screen">
            <Sidebar isDark={isDark} setIsDark={setIsDark}/>

            <div className="flex-1 p-[40px] card-secondary">
                <div className="flex justify-between items-center mb-[30px]">
                    <p className="text-primary text-[32px] font-bold">Diller ro'yxati</p>
                    <div className="bg-[#0052FF] text-white hover:cursor-not-allowed px-[20px] py-[10px] rounded-[12px] flex items-center gap-[10px] cursor-pointer">
                        <img src="/plus.svg" alt="" />
                        <p className="text-[14px] font-medium">Yangi diler qo'shish</p>
                    </div>
                </div>

                <div className="card p-[20px] rounded-[15px] mb-[20px] border border-theme">
                    <div className="flex mb-[16px] card border border-theme rounded-[12px] px-[12px]">
                        <img src="/searchc.svg" alt="" className="ml-[-12px]" />
                        <input
                            type="text"
                            placeholder="Diller nomi yoki mas'ul shaxs bo'yicha qidirish..."
                            className="input-theme w-full text-[14px] p-[12px] outline-none rounded-[12px]"
                            onChange={searchDealers}
                        />
                    </div>
                    <div className="flex gap-[16px]">
                        <select className="select-theme border border-theme p-[10px] rounded-[10px] w-[180px] outline-none" onChange={filterStatus}>
                            <option value="Barchasi">Status</option>
                            <option value="Faol">Faol</option>
                            <option value="Faol emas">Faol emas</option>
                        </select>
                        <select className="select-theme border border-theme p-[10px] rounded-[10px] w-[180px] outline-none" onChange={filterManzil}>
                            <option value="Barchasi">Manzil</option>
                        </select>
                    </div>
                </div>

                <div className="card rounded-[16px] border border-theme overflow-hidden">
                    <div className="table-header py-[16px] text-[12px] grid grid-cols-6 font-bold text-secondary uppercase">
                        <div className="flex justify-center"><input type="checkbox" /></div>
                        <p>Diller nomi</p>
                        <p>Mas'ul shaxs</p>
                        <p>Manzil</p>
                        <p>Status</p>
                        <p className="text-right pr-[24px]">Harakatlar</p>
                    </div>

                    <div className="max-h-[400px] overflow-y-auto no-scrollbar">
                        {currentItems.map((dealer) => (
                            <div key={dealer.id} className="row-hover grid grid-cols-6 py-[20px] px-0 items-center border-b border-theme">
                                <div className="flex justify-center"><input type="checkbox" /></div>
                                <div className="pr-4"><p className="text-primary font-bold text-[14px]">{dealer.name}</p></div>
                                <div className="pr-4"><p className="text-primary text-[14px] font-medium">{dealer.person}</p></div>
                                <div className="pr-4"><p className="text-secondary text-[14px]">{dealer.address}</p></div>
                                <div>
                                    <p className={`inline-block px-[12px] py-[4px] rounded-full text-[12px] font-bold ${dealer.status === 'Faol' ? 'bg-[#ECFDF5] text-[#10B981]' : 'bg-[#FEF2F2] text-[#EF4444]'}`}>
                                        {dealer.status}
                                    </p>
                                </div>
                                <div className="flex justify-end gap-[16px] pr-[24px]">
                                    <img onClick={() => deleteProduct(dealer.id)} src="/delete-red.svg" className="w-[20px] cursor-pointer" alt="" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card flex justify-between items-center px-[24px] py-[16px] border-t border-theme">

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