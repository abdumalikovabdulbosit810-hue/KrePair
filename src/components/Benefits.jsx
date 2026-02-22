import React from 'react'
import icon1 from "../assets/icon1.svg"
import icon2 from "../assets/icon2.svg"
import icon3 from "../assets/icon3.svg"

const Benefits = () => {
  const benefitCards = [
    {
      title: "Удаленная диагностика",
      desc: "Проведем предварительную диагностику по видео с неисправностью от клиента и сориентируем по стоимости ремонта",
      icon: icon1,
      bgColor: "bg-[#C4C4C4]",
      textColor: "text-[#1A1A1A]"
    },
    {
      title: "Покажем причины неисправности",
      desc: "Сделаем бесплатную диагностику и предоставим видео запись. Инженер даст комментарии о причинах неисправности, чтобы у вас не осталось сомнений",
      icon: icon2,
      bgColor: "bg-[#525252]",
      textColor: "text-white"
    },
    {
      title: "Прозрачная цена",
      desc: "Заранее согласуем цену, честную и конкурентную, которая соответствует цене в прайс-листе на нашем сайте",
      icon: icon3,
      bgColor: "bg-[#D66B71]",
      textColor: "text-white"
    }
  ];

  return (
    <section className="w-full bg-[#F5F5F5] py-16 md:py-24">
      <div className="max-w-[1270px] mx-auto px-4 md:px-6">
        
        {/* Sarlavha qismi */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
          <div className="uppercase">
            <h2 className="text-[#1A1A1A] text-3xl md:text-4xl font-extrabold tracking-tight">Наши</h2>
            <h2 className="text-[#E31E44] text-3xl md:text-4xl font-extrabold tracking-tight">Преимущества</h2>
          </div>
          <p className="text-[#1A1A1A] text-sm md:text-base max-w-[500px] font-medium leading-relaxed">
            Сервисный центр KRepair является клиентоориентированным, 
            на первом месте у нас гарантированное качественное и 
            надежное решение задач клиента
          </p>
        </div>

        {/* Kartochkalar (Desktop: 3 talik qator, Mobile: Ustma-ust) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefitCards.map((card, index) => (
            <div 
              key={index}
              className={`${card.bgColor} ${card.textColor} rounded-[25px] p-8 md:p-10 min-h-[420px] flex flex-col justify-between transition-all duration-300 hover:translate-y-[-10px] hover:shadow-2xl cursor-default group`}
            >
              <div className="flex flex-col gap-6">
                {/* Icon qismi */}
                <div className="w-16 h-16 flex items-center justify-start transition-transform duration-300 group-hover:scale-110">
                  <img 
                    src={card.icon} 
                    alt={card.title} 
                    className={`w-full h-full object-contain ${card.bgColor === 'bg-[#525252]' || card.bgColor === 'bg-[#D66B71]' ? 'brightness-0 invert' : ''}`}
                  />
                </div>

                {/* Sarlavha */}
                <h3 className="text-xl md:text-2xl font-bold leading-tight">
                  {card.title}
                </h3>
              </div>

              {/* Tavsif */}
              <p className={`text-sm md:text-base leading-relaxed opacity-90`}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Benefits