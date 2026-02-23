import React from 'react';
import logo2 from "../assets/logo2.svg"


const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-4 sm:px-10 lg:py-16 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 items-start">
          
          <div className="flex flex-col space-y-2">
            <div className="cursor-pointer transition-opacity hover:opacity-80">
                <img src={logo2} alt="" />
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">Прайс-лист</a>
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">О компании</a>
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">Контакты</a>
          </div>

          <div className="flex flex-col space-y-4">
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">Услуги</a>
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">Ремонт аудио техники</a>
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">Ремонт видео техники</a>
          </div>

          <div className="flex flex-col space-y-4">
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">Ремонт телефонов</a>
            <a href="#" className="text-[15px] text-gray-300 hover:text-[#f04a61] active:text-[#d93e54] transition-all duration-200">Ремонт электротранспорта</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-[#f04a61] transition-all duration-200 mt-2">Политика конфиденциальности</a>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-gray-900/50">
          <p className="text-[11px] text-center text-gray-600 tracking-wide">
            © {new Date().getFullYear()} KREPAIR. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;