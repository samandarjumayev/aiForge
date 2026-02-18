import { useEffect, useState } from "react";
import Header from "./components/Header";
import Loader from "./ui/Loader";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Loader2 from "./ui/Loader2";

export default function App(){
  const [part1, setPart1] = useState(true);
  const [part2, setPart2] = useState(false); // true qilishim kerak

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setPart1(false)
      setPart2(true);
    }, 4000);
    const timer2 = setTimeout(() => {
      setPart2(false)
    }, 8000);

    return () => {
      clearTimeout(timer1, timer2)
    };
  }, []);

  if(part1) return <div className="bg-[#151518] w-full h-screen flex items-center justify-center">
    <Loader />
  </div>;

  if (part2) return <div className="bg-[#151518] w-full h-screen flex items-center justify-center">
    <Loader2 />
  </div>;

  return <div data-aos="fade-up">
    
    <Header />
    <Home />
    <Footer />

  </div>
}