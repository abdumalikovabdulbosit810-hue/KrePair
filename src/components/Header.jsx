import React, { useState } from 'react'
import logo from "../assets/logo.svg"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { title: 'Услуги', href: '#' },
    { title: 'Прайс-лист', href: '#' },
    { title: 'О компании', href: '#' },
    { title: 'Контакты', href: '#' },
  ];

  return (
    <header className="w-full bg-white font-sans overflow-x-hidden">
      <div className="max-w-[1270px] mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-[80px] md:h-[100px]">
          
          <div className="flex items-center gap-3 cursor-pointer group">
            <img 
              src={logo} 
              alt="Krepair Logo" 
              className="h-10 md:h-12 w-auto object-contain"
            />
          </div>

          <nav className="hidden lg:flex items-center gap-x-10">
            {menuItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="text-[#1A1A1A] text-[15px] font-medium hover:text-[#E31E44] transition-all duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#E31E44] hover:after:w-full after:transition-all"
              >
                {item.title}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <a 
              href="tel:+74992262928" 
              className="hidden sm:block text-[#1A1A1A] text-lg md:text-xl font-bold hover:text-[#E31E44] transition-colors"
            >
              +7 499 226 29 28
            </a>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[6px] group transition-all"
            >
              <span className={`h-[3px] w-8 bg-[#1A1A1A] rounded-full transition-all ${isOpen ? 'rotate-45 translate-y-[9px]' : ''}`}></span>
              <span className={`h-[3px] w-8 bg-[#1A1A1A] rounded-full transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-[3px] w-8 bg-[#1A1A1A] rounded-full transition-all ${isOpen ? '-rotate-45 -translate-y-[9px]' : ''}`}></span>
            </button>
          </div>
        </div>
      </div>

      <div 
        className={`lg:hidden absolute w-full bg-white z-50 border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? 'top-[80px] opacity-100 visible' : 'top-[120px] opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col p-6 gap-6">
          {menuItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="text-[#1A1A1A] text-lg font-semibold hover:text-[#E31E44] active:scale-95 transition-all"
              onClick={() => setIsOpen(false)}
            >
              {item.title}
            </a>
          ))}
          <hr className="border-gray-100" />
          <a 
            href="tel:+74992262928" 
            className="text-[#E31E44] text-xl font-bold"
          >
            +7 499 226 29 28
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header