import React from "react";
import ikon1 from "../assets/ikon1.svg";
import ikon2 from "../assets/ikon2.svg";
import Vector1 from "../assets/Vector1.svg";
import Vector2 from "../assets/Vector2.svg";
import Vector3 from "../assets/Vector3.svg";

const Features = () => {
  const brands = [
    { name: "7Artisans", logo: "7Artisans" },
    { name: "BOLING", logo: "BOLING" },
    { name: "PortKeys", logo: "PortKeys" },
    { name: "SYNCO", logo: "SYNCO" },
  ];

  const reviews = [
    {
      id: 1,
      name: "Анастасия",
      date: "2022-02-23",
      platform: "google",
      text: "Спасибо большое сервисному центру...",
    },
    {
      id: 2,
      name: "Ирек",
      date: "2022-07-21",
      platform: "yandex",
      text: "Спасибо большое сервисному центру...",
    },
    {
      id: 3,
      name: "Евгения",
      date: "2022-05-22",
      platform: "google",
      text: "Спасибо большое сервисному центру...",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-white">

      {/* Brands */}
      <div className="mb-20">
        <h2 className="text-3xl font-black uppercase mb-2">
          Мы работаем с этими брендами
        </h2>
        <p className="text-[#F04B5F] text-2xl font-black uppercase mb-10">
          И не только
        </p>

        <div className="relative flex items-center">
          <button className="absolute -left-6 z-10 p-2">
            <img src={Vector1} alt="left" className="w-8 h-8" />
          </button>

          <div className="flex w-full justify-between gap-4">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="flex-1 border rounded-2xl h-24 flex items-center justify-center shadow-sm"
              >
                <span className="text-2xl font-bold text-gray-600">
                  {brand.logo}
                </span>
              </div>
            ))}
          </div>

          <button className="absolute -right-6 z-10 p-2">
            <img src={Vector2} alt="right" className="w-8 h-8" />
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div>
        <h2 className="text-3xl font-black uppercase mb-2">
          Отзывы наших
        </h2>
        <p className="text-[#F04B5F] text-2xl font-black uppercase mb-10">
          Клиентов
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-[#F8F8F8] p-6 rounded-xl">

              <div className="flex justify-between mb-4">
                <div>
                  <h4 className="font-black text-lg">{review.name}</h4>
                  <span className="text-xs text-gray-400">
                    Дата: {review.date}
                  </span>
                </div>

                <div className="w-6 h-6">
                  <img
                    src={review.platform === "google" ? ikon1 : ikon2}
                    alt="platform"
                    className="w-full"
                  />
                </div>
              </div>

              <p className="text-sm text-gray-700 mb-6">
                {review.text}
              </p>

              <div className="flex justify-between items-center">
                <button className="text-[10px] uppercase font-bold text-gray-400 border-b">
                  Читать полностью
                </button>

                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <img
                      key={i}
                      src={Vector3}
                      alt="star"
                      className={`w-4 h-4 ${i < 4 ? "" : "opacity-30"}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Features;