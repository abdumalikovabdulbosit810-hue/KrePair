import React from 'react';
import logo2 from "../assets/logo2.svg";

const Map = () => {
  return (
    <section className="relative w-full h-[450px] sm:h-[500px] lg:h-[600px]">
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://yandex.com/map-widget/v1/?ll=37.671370%2C55.721200&z=15"
          width="100%"
          height="100%"
          allowFullScreen={true}
          title="KRepair Location"
          className="grayscale-[0.3]"
        ></iframe>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto h-full px-4 flex items-center justify-start pointer-events-none">
        <div className="bg-[#4d4d4d] text-white p-8 sm:p-10 rounded-[2rem] shadow-2xl w-full max-w-[420px] pointer-events-auto transition-all duration-300 hover:shadow-red-500/10">
          
        <img src={logo2} alt="KRepair Logo" />

          <div className="space-y-6">
            <div className="space-y-1">
              <p className="text-gray-400 text-sm">Москва</p>
              <p className="text-base sm:text-lg font-medium leading-tight">
                ул. Шарикоподшипниковская д.4 к.4а
              </p>
            </div>

            <div>
              <a 
                href="mailto:info@krepair.ru" 
                className="text-base sm:text-lg border-b border-transparent hover:border-[#f04a61] hover:text-[#f04a61] transition-all"
              >
                info@krepair.ru
              </a>
            </div>

            <div className="pt-2">
              <a 
                href="tel:+74992262928" 
                className="text-2xl sm:text-3xl font-bold hover:text-[#f04a61] active:scale-95 inline-block transition-all"
              >
                +7 499 226 29 28
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;