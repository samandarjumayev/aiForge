import { ArrowUpRight, CheckCheck } from "lucide-react";

export default function Home(){
    return <div className="bg-[#151518] text-white">
        <div className="relative h-[calc(100vh-170px)] flex items-center justify-center flex-col leading-[140px]">
            <span className="flex items-center justify-center flex-col z-10 selection:bg-white/0 cursor-context-menu">
                <h4 className="uppercase text-white/80 text-3xl leading-[10px] font-semibold">Intelligent Solution</h4>
                <div className="text-[140px] flex items-end gap-10 font-[900] uppercase">
                    <h1>Innovative</h1>
                    <img src="https://aiforge.baseecom.com/assets/img/hero/radius-img.png" alt="" className="h-[110px]" />
                </div>
                <h1 className="text-[140px] uppercase font-semibold flex items-center gap-14">
                    <span className="text-[#effb53] font-[900]">AI</span> 
                    <p className="font-[cursive] font-[400]">Solutions</p>
                </h1>
            </span>

            {/* bg img */}
            <div className="absolute z-[0]">
                <img src="https://aiforge.baseecom.com/assets/img/hero/color-bg.png" alt="" />
            </div>
        </div>
        <img src="https://aiforge.baseecom.com/assets/img/hero/hero-1.png" alt="" className="w-full" />

        {/* --- */}
        <div className="relative px-[50px] flex flex-col items-center py-25 bg-[#1a1a1e]">
            <div className="flex flex-col items-center z-1">
                <div>
                    <div className="flex items-center gap-3 font-semibold uppercase text-white/80">
                        <img src="https://aiforge.baseecom.com/assets/img/star.png" alt="" className="w-[30px]" />
                        <p>Who We Are</p>
                    </div>
                    <h1 className="text-[65px] leading-[75px]">
                        <p className="font-[700]">Explore The AI Power</p>
                        <p className="font-[cursive]">& Our <span className="text-[#effb53]">Innovative</span> Solutions</p>
                    </h1>
                </div>

                <div className="flex items-center justify-between py-7 gap-10">
                    <div className="flex items-center gap-10">
                        <div className="flex flex-col gap-7 flex-2 ">
                            <button className="border border-zinc-600 bg-[#1d1d21] rounded-full text-[23px] py-7 font-semibold cursor-pointer transition-all duration-300 hover:text-black hover:bg-[#effb53] hover:border-[#effb53] active:duration-75 active:scale-95">Our Mission</button>
                            <button className="border border-zinc-600 bg-[#1d1d21] rounded-full text-[23px] py-7 font-semibold cursor-pointer transition-all duration-300 hover:text-black hover:bg-[#effb53] hover:border-[#effb53] active:duration-75 active:scale-95">Our Vision</button>
                            <button className="border border-zinc-600 bg-[#1d1d21] rounded-full text-[23px] py-7 font-semibold cursor-pointer transition-all duration-300 hover:text-black hover:bg-[#effb53] hover:border-[#effb53] active:duration-75 active:scale-95">Key Feature</button>
                        </div>

                        <span className="border-l border-zinc-600 h-80"></span>

                        <div className="flex flex-col items-start gap-3 flex-3">
                            <p className="text-white/80 text-[18px]">Duise sagittis accumsan magna on adipiscine laoreet ultrices magna consectetuer eiaculis rutrum morbie habitasse orcids libero porttitor molestie mollise</p>
                            <div className="leading-[35px]">
                                <p className="flex items-center gap-3 font-semibold text-[19px]">
                                    <CheckCheck color="#effb53" />
                                    <span>Real-World Transformations</span>
                                </p>
                                <p className="flex items-center gap-3 font-semibold text-[19px]">
                                    <CheckCheck color="#effb53" />
                                    <span>Innovative AI Solutions</span>
                                </p>
                                <p className="flex items-center gap-3 font-semibold text-[19px]">
                                    <CheckCheck color="#effb53" />
                                    <span>Bot Brains, Business Boosters</span>
                                </p>
                            </div>

                            <button className="flex items-center gap-3 mt-12 border border-zinc-600 text-[#effb53] rounded-full text-[20px] py-4 px-15 font-semibold cursor-pointer transition-all duration-300 hover:text-black hover:bg-[#effb53] hover:border-[#effb53] active:duration-75 active:scale-95">
                                <p>Explore Now</p>
                                <ArrowUpRight size={19} className="mt-1" />
                            </button>
                        </div>
                    </div>

                    <img src="https://aiforge.baseecom.com/assets/img/about/01.jpg" alt="" className="rounded-3xl w-[530px]" />
                </div>
            </div>

            <img src="https://aiforge.baseecom.com/assets/img/hero/color-bg.png" alt="" className="absolute top-0 right-0" />
            <img src="https://aiforge.baseecom.com/assets/img/about/color-bg-shape.png" alt="" className="absolute left-0 bottom-0" />
        </div>

        {/* --- */}
        <div className="px-[50px] py-17 flex items-center justify-center gap-25 bg-[#1a1a1e]">
            <div className="flex items-center gap-7">
                <div className="bg-[#effb53] p-7 rounded-tl-full rounded-tr-full rounded-bl-full w-[100px] h-[100px] flex items-center justify-center">
                    <img src="https://aiforge.baseecom.com/assets/img/icon/01.svg" alt="" className="w-full" />
                </div>
                <span className="border-l border-zinc-600 h-25"></span>
                <div className="leading-[50px] flex flex-col gap-1">
                    <h3 className="text-[70px] font-semibold">236</h3>
                    <p className="text-[24px] text-white/80">Finished Projects</p>
                </div>
            </div>
            <div className="flex items-center gap-7">
                <div className="bg-[#effb53] p-7 rounded-tl-full rounded-tr-full rounded-bl-full w-[100px] h-[100px] flex items-center justify-center">
                    <img src="https://aiforge.baseecom.com/assets/img/icon/01.svg" alt="" className="w-full" />
                </div>
                <span className="border-l border-zinc-600 h-25"></span>
                <div className="leading-[50px] flex flex-col gap-1">
                    <h3 className="text-[70px] font-semibold">236</h3>
                    <p className="text-[24px] text-white/80">Finished Projects</p>
                </div>
            </div>
            <div className="flex items-center gap-7">
                <div className="bg-[#effb53] p-7 rounded-tl-full rounded-tr-full rounded-bl-full w-[100px] h-[100px] flex items-center justify-center">
                    <img src="https://aiforge.baseecom.com/assets/img/icon/01.svg" alt="" className="w-full" />
                </div>
                <span className="border-l border-zinc-600 h-25"></span>
                <div className="leading-[50px] flex flex-col gap-1">
                    <h3 className="text-[70px] font-semibold">236</h3>
                    <p className="text-[24px] text-white/80">Finished Projects</p>
                </div>
            </div>
        </div>

        {/* --- */}
        <div className="flex flex-col items-center gap-2 py-20 px-[50px] bg-[#151518]">
            <p className="flex items-center gap-2 uppercase text-[18px] font-semibold text-white/70">
                <img src="https://aiforge.baseecom.com/assets/img/star.png" alt="" className="w-[25px]" />
                <span>Popular services</span>
            </p>
            <h3 className="text-[65px] font-[900]">Exclusive AI-powered</h3>
            <h3 className="text-[65px] leading-[60px]">Idea & <span className="text-[#effb53]">Automation</span> Services</h3>

            {/*  */}
            <div className="w-full py-10 grid grid-cols-2 grid-rows-2 gap-15">
                <div className="flex items-center gap-5">
                    <img src="https://aiforge.baseecom.com/assets/img/service/01.jpg" alt="" className="h-[290px] rounded-3xl" />
                    <div className="bg-[#1d1d21] p-10 rounded-3xl border border-zinc-700 h-[330px]">
                        <h3 className="text-[27px] mb-[15px] font-semibold">Business Strategy Planning</h3>
                        <p className="text-[18px] text-white/70 mb-[15px]">Duise sagettis rosend accumsas magna onest curos adipiscine contacting the agency secondar</p>
                        <button className="flex items-center text-[18px] gap-2 hover:text-[#effb53] transition-all duration-200 cursor-pointer font-semibold">
                            <p>More Details</p>
                            <ArrowUpRight />
                        </button>
                    </div>
                </div>
                <div className="flex items-center gap-5">
                    <img src="https://aiforge.baseecom.com/assets/img/service/02.jpg" alt="" className="h-[290px] rounded-3xl" />
                    <div className="bg-[#1d1d21] p-10 rounded-3xl border border-zinc-700 h-[330px]">
                        <h3 className="text-[27px] mb-[15px] font-semibold">Data analysis services</h3>
                        <p className="text-[18px] text-white/70 mb-[15px]">Duise sagettis rosend accumsas magna onest curos adipiscine contacting the agency secondar</p>
                        <button className="flex items-center text-[18px] gap-2 hover:text-[#effb53] transition-all duration-200 cursor-pointer font-semibold">
                            <p>More Details</p>
                            <ArrowUpRight />
                        </button>
                    </div>
                </div>
                <div className="flex items-center gap-5">
                    <img src="https://aiforge.baseecom.com/assets/img/service/03.jpg" alt="" className="h-[290px] rounded-3xl" />
                    <div className="bg-[#1d1d21] p-10 rounded-3xl border border-zinc-700 h-[330px]">
                        <h3 className="text-[27px] mb-[15px] font-semibold">Machine learning models</h3>
                        <p className="text-[18px] text-white/70 mb-[15px]">Duise sagettis rosend accumsas magna onest curos adipiscine contacting the agency secondar</p>
                        <button className="flex items-center text-[18px] gap-2 hover:text-[#effb53] transition-all duration-200 cursor-pointer font-semibold">
                            <p>More Details</p>
                            <ArrowUpRight />
                        </button>
                    </div>
                </div>
                <div className="flex items-center gap-5">
                    <img src="https://aiforge.baseecom.com/assets/img/service/04.jpg" alt="" className="h-[290px] rounded-3xl" />
                    <div className="bg-[#1d1d21] p-10 rounded-3xl border border-zinc-700 h-[330px]">
                        <h3 className="text-[27px] mb-[15px] font-semibold">Custom artificial solutions</h3>
                        <p className="text-[18px] text-white/70 mb-[15px]">Duise sagettis rosend accumsas magna onest curos adipiscine contacting the agency secondar</p>
                        <button className="flex items-center text-[18px] gap-2 hover:text-[#effb53] transition-all duration-200 cursor-pointer font-semibold">
                            <p>More Details</p>
                            <ArrowUpRight />
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* --- */}
        <div className="bg-[#1a1a1e] px-[50px] relative flex flex-col items-center py-20">
            <div className="leading-[150px] z-10 pb-20">
                <p className="text-[150px] font-[700]">Selected</p>
                <p className="text-[150px] flex items-center gap-5 ml-30">
                    <img src="https://aiforge.baseecom.com/assets/img/has.png" alt="" />
                    <span>Projects</span>
                </p>
            </div>
            {/* bg img */}
            {/* <img src="https://aiforge.baseecom.com/assets/img/project/color-bg.png" alt="" className="absolute top-0 right-0 z-0" /> */}

            {/* 1 */}
            <div className="flex items-center justify-between w-full mb-10">
                <div className="flex-1">
                    <img src="https://aiforge.baseecom.com/assets/img/project/01.jpg" alt="" className="rounded-[60px] w-[700px] transition-all duration-500 hover:rotate-10" />
                </div>

                <div className="flex items-center justify-center flex-1">
                    <div className="flex flex-col items-start px-[200px]">
                        <p className="border border-zinc-600 rounded-2xl py-1 px-5 font-semibold text-white/80 mb-7">25 july, 2024</p>
                        <h2 className="text-[65px] font-[700] leading-[65px] mb-7 hover:text-[#effb53] transition-all duration-300 cursor-pointer">Machine <br /> Learning</h2>
                        <p className="font-semibold text-white/80">Duise sagettise rosend acum oneste curos adipiscine contacting the everyday agency secondar overseas</p>
                        <button className="flex items-center gap-2 mt-12 border border-zinc-600 py-5 px-10 rounded-4xl cursor-pointer text-[18px] font-semibold text-[#effb53] hover:bg-[#effb53] hover:border-[#effb53] hover:text-black transition-all duration-500 hover:duration-250">
                            <p>Explore Now</p>
                            <ArrowUpRight />
                        </button>
                    </div>
                </div>
            </div>

            {/* 2 */}
            <div className="flex flex-row-reverse items-center justify-between w-full mb-10">
                <div className="flex-1">
                    <img src="https://aiforge.baseecom.com/assets/img/project/02.jpg" alt="" className="rounded-[60px] w-[700px] transition-all duration-500 hover:-rotate-10" />
                </div>

                <div className="flex items-center justify-center flex-1">
                    <div className="flex flex-col items-start px-[200px]">
                        <p className="border border-zinc-600 rounded-2xl py-1 px-5 font-semibold text-white/80 mb-7">25 july, 2024</p>
                        <h2 className="text-[65px] font-[700] leading-[65px] mb-7 hover:text-[#effb53] transition-all duration-300 cursor-pointer">Business <br /> Analytics</h2>
                        <p className="font-semibold text-white/80">Duise sagettise rosend acum oneste curos adipiscine contacting the everyday agency secondar overseas</p>
                        <button className="flex items-center gap-2 mt-12 border border-zinc-600 py-5 px-10 rounded-4xl cursor-pointer text-[18px] font-semibold text-[#effb53] hover:bg-[#effb53] hover:border-[#effb53] hover:text-black transition-all duration-500 hover:duration-250">
                            <p>Explore Now</p>
                            <ArrowUpRight />
                        </button>
                    </div>
                </div>
            </div>

            {/* 3 */}
            <div className="flex items-center justify-between w-full">
                <div className="flex-1">
                    <img src="https://aiforge.baseecom.com/assets/img/project/03.jpg" alt="" className="rounded-[60px] w-[700px] transition-all duration-500 hover:rotate-10" />
                </div>

                <div className="flex items-center justify-center flex-1">
                    <div className="flex flex-col items-start px-[200px]">
                        <p className="border border-zinc-600 rounded-2xl py-1 px-5 font-semibold text-white/80 mb-7">25 july, 2024</p>
                        <h2 className="text-[65px] font-[700] leading-[65px] mb-7 hover:text-[#effb53] transition-all duration-300 cursor-pointer">Marketing <br /> Solutions</h2>
                        <p className="font-semibold text-white/80">Duise sagettise rosend acum oneste curos adipiscine contacting the everyday agency secondar overseas</p>
                        <button className="flex items-center gap-2 mt-12 border border-zinc-600 py-5 px-10 rounded-4xl cursor-pointer text-[18px] font-semibold text-[#effb53] hover:bg-[#effb53] hover:border-[#effb53] hover:text-black transition-all duration-500 hover:duration-250">
                            <p>Explore Now</p>
                            <ArrowUpRight />
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* --- */}
        <div className="w-full">
            <img src="https://aiforge.baseecom.com/assets/img/paralax-bg.jpg" alt="" />
        </div>


    </div>
}