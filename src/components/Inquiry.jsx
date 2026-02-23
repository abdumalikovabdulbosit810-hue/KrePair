import React from 'react';

const Inquiry = () => {
  return (
    <section className="bg-[#4d4d4d] py-12 px-4 sm:px-6 lg:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-10 gap-4">
          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-tight">
            У вас остались <br />
            <span className="text-[#f04a61]">вопросы?</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-[300px]">
            Оставьте заявку, мы свяжемся с вами и ответим на них
          </p>
        </div>

        <div className="bg-[#f5f5f5] rounded-3xl p-6 sm:p-10 lg:p-14 shadow-2xl">
          <form className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Ваше имя"
                className="w-full bg-white border border-gray-200 rounded-lg py-4 px-5 outline-none focus:border-[#f04a61] transition-colors placeholder:text-gray-400 text-gray-700"
              />
              <input
                type="email"
                placeholder="E-mail"
                className="w-full bg-white border border-gray-200 rounded-lg py-4 px-5 outline-none focus:border-[#f04a61] transition-colors placeholder:text-gray-400 text-gray-700"
              />
              <input
                type="tel"
                placeholder="Телефон*"
                required
                className="w-full bg-white border border-gray-200 rounded-lg py-4 px-5 outline-none focus:border-[#f04a61] transition-colors placeholder:text-gray-400 text-gray-700"
              />
            </div>

            <div className="relative">
              <textarea
                placeholder="Опишите проблему и добавьте видео неисправности"
                className="w-full h-full min-h-[180px] bg-white border border-gray-200 rounded-lg py-4 px-5 pr-12 outline-none focus:border-[#f04a61] transition-colors placeholder:text-gray-400 text-gray-700 resize-none"
              ></textarea>
              <div className="absolute bottom-4 right-4 p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-500 rotate-45"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                  />
                </svg>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col items-center mt-4">
              <button
                type="submit"
                className="bg-[#f04a61] text-white font-semibold py-4 px-12 rounded-xl hover:bg-[#d93e54] active:scale-95 transition-all duration-200 shadow-lg shadow-red-500/20 mb-4 w-full sm:w-auto"
              >
                Оставить заявку
              </button>
              <p className="text-[10px] sm:text-xs text-center text-gray-500 max-w-[350px]">
                Нажимая на данную кнопку вы соглашаетесь <br className="hidden sm:block" /> с{' '}
                <a href="#" className="underline hover:text-gray-800">
                  политикой конфиденциальности
                </a>
              </p>
            </div>
          </form>
        </div>

        <div className="mt-16 flex flex-col items-start space-y-8 text-white md:hidden">
            <div className="flex items-center gap-2">
                <span className="text-[#f04a61] text-3xl font-bold">k</span>
                <span className="text-3xl font-light tracking-widest">repair</span>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
                <p className="font-bold text-white">Москва</p>
                <p>ул. Шарикоподшипниковская д.4 к.4а</p>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
                <p>info@krepair.ru</p>
                <p className="text-xl font-bold text-white">+7 499 226 29 28</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Inquiry;