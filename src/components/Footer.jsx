import { NavLink } from "react-router-dom";

export default function Footer(){
    return <div className="bg-[#151518] px-[50px] w-full py-7 text-white flex items-center justify-between border-t border-zinc-700 z-10 relative">
        <div className="flex items-center gap-5">
            <img src="https://cdn-icons-png.flaticon.com/128/16921/16921802.png" alt="" className="w-[40px]" />
            <h1 className="font-[monospace] text-4xl font-semibold">AIForge</h1>
        </div>
        <p className="text-xl text-white/80">Namespaceit © 2024. All Rights Reserved.</p>
        <div className="flex items-center gap-2">
            <a href={'https://www.t.me/developersamandar'} className="cursor-pointer hover:bg-zinc-600/30 p-1 rounded-full transition-all duration-200 active:duration-75 active:scale-90">
                <img src="https://cdn-icons-png.flaticon.com/128/5968/5968804.png" alt="" className="w-[30px]" />
            </a>
            <button className="cursor-pointer hover:bg-zinc-600/30 p-1 rounded-full transition-all duration-200 active:duration-75 active:scale-90">
                <img src="https://cdn-icons-png.flaticon.com/128/15047/15047435.png" alt="" className="w-[30px]" />
            </button>
            <button className="cursor-pointer hover:bg-zinc-600/30 p-1 rounded-full transition-all duration-200 active:duration-75 active:scale-90">
                <img src="https://cdn-icons-png.flaticon.com/128/145/145807.png" alt="" className="w-[30px]" />
            </button>
            <a href="https://youtube.com/@frontend_react?si=HEjgC9YNabfTqsPg" className="cursor-pointer hover:bg-zinc-600/30 p-1 rounded-full transition-all duration-200 active:duration-75 active:scale-90">
                <img src="https://cdn-icons-png.flaticon.com/128/3670/3670147.png" alt="" className="w-[30px]" />
            </a>
        </div>
    </div>
}