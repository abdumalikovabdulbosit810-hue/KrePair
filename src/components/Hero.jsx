import React from 'react'
import hero from "../assets/hero.png"

const Hero = () => {
  return (
    <section className="w-full bg-white pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="max-w-[1270px] mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <h1 className="text-[#1A1A1A] text-[40px] md:text-[56px] lg:text-[64px] font-extrabold uppercase leading-[1.1] tracking-tight">
              СЕРВИСНЫЙ ЦЕНТР
            </h1>
            
            <p className="mt-6 text-[#8E8E8E] text-lg md:text-[22px] font-normal leading-relaxed max-w-[500px]">
              по ремонту техники в Москве
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button className="bg-[#E31E44] text-white px-8 py-4 rounded-lg text-[15px] font-bold hover:bg-[#c21a3a] active:scale-95 transition-all duration-300 shadow-lg shadow-red-200/50">
                Получить консультацию
              </button>
              
              <button className="bg-transparent text-[#1A1A1A] border-2 border-[#1A1A1A] px-8 py-4 rounded-lg text-[15px] font-bold hover:bg-[#1A1A1A] hover:text-white active:scale-95 transition-all duration-300">
                Смотреть прайс-лист
              </button>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-square xl:aspect-[4/3]">
              <img 
                src={hero} 
                alt="Repair Service"
                className="w-full h-full object-cover rounded-[30px] md:rounded-[40px] shadow-2xl"
              />
              <div className="absolute inset-0 bg-black/5 rounded-[30px] md:rounded-[40px]"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero