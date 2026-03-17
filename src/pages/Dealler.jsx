import  { useState } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import { initialDealers } from "../data/data.js";


export default function Dealer() {
    const [data, setData] = useState(initialDealers);

    function searchDealers(e) {
        const val = e.target.value.toLowerCase();
        const res = initialDealers.filter(item =>
            item.name.toLowerCase().includes(val) ||
            item.person.toLowerCase().includes(val)
        );
        setData(res);
    }
    function deleteProduct(id){
        const res =data.filter(value => value.id !== id);
        setData(res);
    }

    function filterStatus(e) {
        const statusVal = e.target.value;
        if (statusVal === "Barchasi") {
            setData(initialDealers);
        } else {
            const res = initialDealers.filter(item => item.status === statusVal);
            setData(res);
        }
    }

    function filterManzil(e) {
        const manzilVal = e.target.value;
        if (manzilVal === "Barchasi") {
            setData(initialDealers);
        } else {
            const res = initialDealers.filter(item => item.address === manzilVal);
            setData(res);
        }
    }


    return (
        <div className="flex bg-[#F8F9FB] min-h-screen">
            <Sidebar />

            <div className="flex-1 p-[40px]">
                <div className="flex justify-between items-center mb-[30px]">
                    <p className="text-[32px] font-bold text-[#1A202C]">Diller ro'yxati</p>
                    <div className="bg-[#0052FF] text-white px-[20px] py-[10px] rounded-[12px] flex items-center gap-[10px] ">
                        <img src="/plus.svg" alt="" className="" />
                        <p className="text-[14px] font-medium">Yangi diler qo'shish</p>
                    </div>
                </div>

                <div className="bg-white p-[20px] rounded-[15px] mb-[20px] border border-[#E5E7EB]">
                    <div className="flex  mb-[16px] bg-[#FFFFFF] border border-[#E5E7EB] rounded-[12px] px-[12px]">
                        <img src="/searchc.svg" alt="" className="ml-[-12px]" />
                        <input
                            type="text"
                            placeholder="Diller nomi yoki mas'ul shaxs bo'yicha qidirish..."
                            className="w-full bg-transparent text-black text-[14px] p-[12px] "
                            onChange={searchDealers}
                        />
                    </div>
                    <div className="flex gap-[16px]">
                        <select className="border border-[#E5E7EB] p-[10px] rounded-[10px] w-[180px] bg-white text-gray-500 " onChange={filterStatus}>
                            <option value="Barchasi">Status</option>
                            <option value="Faol">Faol</option>
                            <option value="Faol emas">Faol emas</option>
                        </select>
                        <select className="border border-[#E5E7EB] p-[10px] rounded-[10px] w-[180px] bg-white text-gray-500 outline-none" onChange={filterManzil}>
                            <option value="Barchasi">Manzil</option>
                            <option value="Toshkent sh.">Toshkent sh.</option>
                            <option value="Samarqand v.">Samarqand v.</option>
                            <option value="Buxoro v.">Buxoro v.</option>
                            <option value="Farg'ona v.">Farg'ona v.</option>
                        </select>
                    </div>
                </div>

                <div className="bg-[#EBF2FF] p-[15px] rounded-[12px] mb-[20px] flex justify-between items-center border border-[#D1E1FF]">
                    <p className="text-[#0052FF] font-medium text-[14px] ml-[8px]">3 diler tanlandi</p>
                    <div className="flex gap-[10px]">
                        <div className="bg-white border border-[#E5E7EB] px-[16px] py-[8px] rounded-[10px] flex items-center gap-[8px]">
                            <img src="/pencel.svg" className="w-[16px]" alt=""/>
                            <p className="text-[14px] text-[#1F2937] font-bold">Statusni o'zgartirish</p>
                        </div>
                        <div className="bg-[#EF4444] text-white px-[16px] py-[8px] rounded-[10px] flex items-center gap-[8px] ">
                            <img src="/delete.svg" className="" alt=""/>
                            <p className="text-[14px] font-bold">O'chirish</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-[16px] border border-[#E5E7EB] overflow-hidden">
                    <div className="bg-[#F9FAFC] py-[16px] text-[12px] grid grid-cols-6 font-bold text-[#374151] uppercase">
                        <div className="flex justify-center">
                            <input
                                type="checkbox"
                                className="w-[18px] h-[18px] appearance-none bg-[#F3F4F6] border border-[#D1D5DB] rounded-[6px] checked:bg-[#0052FF] checked:border-[#0052FF] relative cursor-pointer flex items-center justify-center checked:after:content-[''] checked:after:absolute checked:after:w-[10px] checked:after:h-[6px] checked:after:border-l-[2.5px] checked:after:border-b-[2.5px] checked:after:border-white checked:after:rotate-[-45deg] checked:after:mt-[-2px]"
                            />
                        </div>
                        <p>Diller nomi</p>
                        <p>Mas'ul shaxs</p>
                        <p>Manzil</p>
                        <p>Status</p>
                        <p className="text-right pr-[24px]">Harakatlar</p>
                    </div>

                    <div className="max-h-[400px] overflow-y-auto ">
                        {data.map((dealer) => (
                            <div key={dealer.id} className="grid grid-cols-6 py-[20px] px-0 items-center hover:bg-[#F9FAFC]">
                                <div className="flex justify-center">
                                    <input
                                        type="checkbox"
                                        className="w-[18px] h-[18px] appearance-none bg-[#F3F4F6] border border-[#D1D5DB] rounded-[6px] checked:bg-[#0052FF] checked:border-[#0052FF] relative cursor-pointer flex items-center justify-center checked:after:content-[''] checked:after:absolute checked:after:w-[10px] checked:after:h-[6px] checked:after:border-l-[2.5px] checked:after:border-b-[2.5px] checked:after:border-white checked:after:rotate-[-45deg] checked:after:mt-[-2px]"
                                    />
                                </div>
                                <div className="pr-4">
                                    <p className="font-bold text-[#1F2937] text-[14px]">{dealer.name}</p>
                                    <p className="text-[12px] text-[#9CA3AF]">ID: {dealer.id}</p>
                                </div>
                                <div className="pr-4">
                                    <p className="text-[#374151] text-[14px] font-medium">{dealer.person}</p>
                                    <p className="text-[12px] text-[#9CA3AF]">{dealer.phone}</p>
                                </div>
                                <div className="pr-4">
                                    <p className="text-[#4B5563] text-[14px]">{dealer.address}</p>
                                </div>
                                <div>
                                    <p className={`inline-block px-[12px] py-[4px] rounded-full text-[12px] font-bold ${
                                        dealer.status === 'Faol' ? 'bg-[#ECFDF5] text-[#10B981]' : 'bg-[#FEF2F2] text-[#EF4444]'
                                    }`}>
                                        {dealer.status}
                                    </p>
                                </div>
                                <div className="flex justify-end gap-[16px] pr-[24px]">
                                    <img src="/reiv.svg" className="w-[20px] " alt=""/>
                                    <img src="/pencel.svg" className="w-[20px] " alt=""/>
                                    <img onClick={() => deleteProduct(dealer.id)}  src="/delete-red.svg" className="w-[20px]"  alt=""/>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}