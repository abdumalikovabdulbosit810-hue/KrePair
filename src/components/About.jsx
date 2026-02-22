import React from 'react'
import img1 from "../assets/img1.png"
import img2 from "../assets/img2.jpg"
import img3 from "../assets/img3.jpg"
import img4 from "../assets/img4.jpg"
import img5 from "../assets/img5.jpg"

const About = () => {
  const services = [
    {
      title: "Ремонт",
      subTitle: "аудио техники",
      desc: "Мы выполняем качественный ремонт аудиотехники, включая колонки, усилители и прочее оборудование, выдаем гарантию и имеем необходимые запчасти в наличии.",
      img: img1,
      reverse: false
    },
    {
      title: "Ремонт",
      subTitle: "фото/видео техники",
      desc: "Осуществляем ремонт современной цифровой фото и видео аппаратуры, проводимый первоклассными инженерами.",
      img: img2,
      reverse: true
    },
    {
      title: "Ремонт",
      subTitle: "телефонов",
      desc: "Мы предоставляем полный спектр услуг по обслуживанию и ремонту мобильных устройств марки Apple.",
      img: img3,
      reverse: false
    },
    {
      title: "Ремонт",
      subTitle: "электротранспорта",
      desc: "Осуществляем ремонт электровелосипедов, сигвеев, моноколес, электросамокатов, гироскутеров и пр.",
      img: img4,
      reverse: true
    },
    {
      title: "Ремонт",
      subTitle: "телевизоров",
      desc: "Сервисный центр Krepair выполнит профессиональный ремонт телевизоров любых марок и моделей.",
      img: img5,
      reverse: false
    }
  ];

  return (
    <section className="w-full bg-[#525252] py-16 md:py-24">
      <div className="max-w-[1270px] mx-auto px-4 md:px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
          <div className="uppercase">
            <h2 className="text-white text-3xl md:text-4xl font-bold">Наши услуги</h2>
            <h2 className="text-[#E31E44] text-3xl md:text-4xl font-bold">для вас</h2>
          </div>
          <p className="text-gray-300 text-sm md:text-base max-w-[450px] leading-relaxed">
            Наша компания оказывает полный спектр услуг, имеет надежную репутацию, 
            и успела завоевать доверие и расположение своих клиентов.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`bg-white rounded-[25px] p-8 md:p-12 flex flex-col min-h-[350px] justify-center relative overflow-hidden transition-all duration-300 hover:shadow-2xl group ${
                service.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
              } items-center gap-10`}
            >
              <div className="w-full md:w-1/2 z-10">
                <h3 className="text-[#1A1A1A] text-2xl md:text-3xl font-bold mb-4">
                  {service.title} <span className="text-[#E31E44]">{service.subTitle}</span>
                </h3>
                <p className="text-[#525252] text-base md:text-lg mb-8 max-w-[400px]">
                  {service.desc}
                </p>
                <button className="px-8 py-3 border-2 border-[#1A1A1A] rounded-lg text-sm font-bold hover:bg-[#1A1A1A] hover:text-white transition-all active:scale-95">
                  Подробнее
                </button>
              </div>

              <div className="w-full md:w-1/2 flex justify-center items-center z-10">
                <img 
                  src={service.img} 
                  alt={service.subTitle}
                  className="max-h-[220px] md:max-h-[280px] object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default About