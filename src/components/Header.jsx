import { ChevronDown, Clock, Facebook, Linkedin, Mail, MapPin, Menu, Phone, Search, Twitter, X, Youtube } from "lucide-react";
import { useState } from "react"


export default function Header(){
    const [openMenu, setOpenMenu] = useState(null);
    const handleToggleMenu = (menu) => {
        setOpenMenu(menu == openMenu ? null : menu);
    }

    return <div className="bg-[#151518] text-white h-[80px] px-[50px] flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-15">
            <div className="flex items-center gap-2">
                <img src="https://cdn-icons-png.flaticon.com/128/16921/16921802.png" alt="" className="w-[40px]" />
                <h1 className="font-[monospace] text-4xl font-semibold">AIForge</h1>
            </div>

            <div className="flex items-center gap-10 text-xl">
                <div className="relative">
                    <p onClick={() => handleToggleMenu('home')} className={`${openMenu == 'home' ? 'text-[#effb53]' : ''} flex items-center gap-2 cursor-pointer hover:text-[#effb53] transition-all duration-300`}>
                        <p>Home</p>
                        <ChevronDown />
                    </p>

                    {openMenu == 'home' ? (
                        <div className={`bg-[#151518] flex flex-col items-start gap-1 absolute top-[52px] border-t-5 border-[#effb53] py-3 px-5 w-[200px]`}>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Home 01</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Home 02</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Home 03</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Home 04</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Home 05</button>
                        </div>
                    ) : ''}
                </div>
                <p className="cursor-pointer hover:text-[#effb53] transition-all duration-300">About Us</p>
                <div className="relative">
                    <p onClick={() => handleToggleMenu('pages')} className={`${openMenu == 'pages' ? 'text-[#effb53]' : ''} flex items-center gap-2 cursor-pointer hover:text-[#effb53] transition-all duration-300`}>
                        <p>Pages</p>
                        <ChevronDown />
                    </p>

                    {openMenu == 'pages' ? (
                        <div className={`bg-[#151518] flex flex-col items-start gap-1 absolute top-[52px] border-t-5 border-[#effb53] py-3 px-5 w-[200px]`}>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Pages 01</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Pages 02</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Pages 03</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Pages 04</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Pages 05</button>
                        </div>
                    ) : ''}
                </div>
                <div className="relative">
                    <p onClick={() => handleToggleMenu('blog')} className={`${openMenu == 'blog' ? 'text-[#effb53]' : ''} flex items-center gap-2 cursor-pointer hover:text-[#effb53] transition-all duration-300`}>
                        <p>Blog</p>
                        <ChevronDown />
                    </p>

                    {openMenu == 'blog' ? (
                        <div className={`bg-[#151518] flex flex-col items-start gap-1 absolute top-[52px] border-t-5 border-[#effb53] py-3 px-5 w-[200px]`}>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Blog 01</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Blog 02</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Blog 03</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Blog 04</button>
                            <button className="hover:text-[#effb53] cursor-pointer transition-all duration-300 hover:pl-3 w-full text-left py-1">Blog 05</button>
                        </div>
                    ) : ''}
                </div>
                <p className="cursor-pointer hover:text-[#effb53] transition-all duration-300">Contact</p>
            </div>
        </div>

        <div className="h-full flex items-center gap-6">
            <button className="flex items-center gap-2 cursor-pointer hover:text-[#effb53] transition-all duration-300 active:duration-75 active:scale-95">
                <img src="https://aiforge.baseecom.com/assets/img/discord.svg" alt="" />
                <p className="text-[19px] font-semibold">Join now</p>
            </button>
            <button className="cursor-pointer hover:text-[#effb53] transition-all duration-300 active:duration-75 active:scale-95">
                <Search />
            </button>
            <button onClick={() => handleToggleMenu('menu')} className="cursor-pointer hover:text-[#effb53] transition-all duration-300 active:duration-75 active:scale-95">
                <Menu />
            </button>
        </div>

        <div className={`${openMenu == 'menu' ? 'right-0 duration-300' : 'right-[-410px] duration-700'} w-[400px] border-l-3 border-[#effb53] px-7 py-8 overflow-hidden fixed top-0  bg-[#1a1a1e] h-screen transition-all`}>
            <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-2">
                    <img src="https://cdn-icons-png.flaticon.com/128/16921/16921802.png" alt="" className="w-[40px]" />
                    <h1 className="font-[monospace] text-4xl font-semibold">AIForge</h1>
                </div>
                <button onClick={() => handleToggleMenu('menu')} className="bg-[#effb53] rounded-full text-black p-2 transition-all duration-200 active:duration-75 active:scale-90 cursor-pointer">
                    <X size={19} />
                </button>
            </div>

            <p className="text-[18px] text-white/80">Nullam dignissim, ante scelerisque the is euismod fermentum odio sem semper the is erat, a feugiat leo urna eget eros. Duis Aenean a imperdiet risus.</p>
            <h3 className="text-xl font-semibold my-7">Contact Info</h3>
            <div className="flex flex-col gap-5">
                <p className="flex items-center gap-4 text-[17px] text-white/80 font-semibold">
                    <MapPin size={19} color="#effb53" />
                    <span>Main Street, Melbourne, Australia</span>
                </p>
                <p className="flex items-center gap-4 text-[17px] text-white/80 font-semibold">
                    <Mail size={19} color="#effb53" />
                    <span>info@example.com</span>
                </p>
                <p className="flex items-center gap-4 text-[17px] text-white/80 font-semibold">
                    <Clock size={19} color="#effb53" />
                    <span>Mod-friday, 09am -05pm</span>
                </p>
                <p className="flex items-center gap-4 text-[17px] text-white/80 font-semibold">
                    <Phone size={19} color="#effb53" />
                    <span>+998 91 909 40 97</span>
                </p>
            </div>

            <button className="text-[#effb53] font-semibold w-full h-[60px] my-7 rounded-4xl border border-zinc-600 text-[19px] transition-all duration-300 hover:bg-[#effb53] hover:text-black cursor-pointer active:duration-75 active:scale-95">
                Get A Quote
            </button>

            <div className="flex items-center gap-5">
                <button className="hover:text-[#effb53] transition-all duration-300 cursor-pointer">
                    <Facebook size={24} />
                </button>
                <button className="hover:text-[#effb53] transition-all duration-300 cursor-pointer">
                    <Twitter size={24} />
                </button>
                <button className="hover:text-[#effb53] transition-all duration-300 cursor-pointer">
                    <Youtube size={24} />
                </button>
                <button className="hover:text-[#effb53] transition-all duration-300 cursor-pointer">
                    <Linkedin size={24} />
                </button>
            </div>
        </div>
    </div>
}