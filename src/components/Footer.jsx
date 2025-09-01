import React from "react";
import bgImg from "../assets/img1.png";



const Footer = () => {
  return (
    <footer className="bg-[#00AEEF] text-white pt-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section - Newsletter */}
        <div
          className="relative w-full h-[500px] flex items-center justify-center"
          style={{
            backgroundImage: `url(${bgImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative bg-black/50 text-center text-white p-8 rounded-lg mb-10">
            <h2 className="text-yellow-400 font-bold">TRUE FITNESS</h2>
            <h1 className="text-2xl md:text-3xl font-bold mt-2">
              ПОЛУЧИТЕ ЭКСКЛЮЗИВНОЕ ПРЕДЛОЖЕНИЕ НА <br />
              <span className="text-blue-400">ТРЕНАЖЕРЫ TRUE FITNESS</span>
            </h1>
            <p className="mt-3 text-sm text-gray-200">
              МЫ БУДЕМ РАДЫ ПРОКОНСУЛЬТИРОВАТЬ ВАС И ПОМОЧЬ С ПОДБОРОМ ОБОРУДОВАНИЯ
            </p>

            {/* Form */}
            <form className="mt-6 flex flex-col md:flex-row gap-3 justify-center">
              <input
                type="text"
                placeholder="ИМЯ"
                className="p-3 rounded-md w-full md:w-48 text-white"
              />
              <input
                type="tel"
                placeholder="+998 (99)-999-99-99"
                className="p-3 rounded-md w-full md:w-56 text-white"
              />
              <input
                type="email"
                placeholder="E-MAIL"
                className="p-3 rounded-md w-full md:w-56 text-white"
              />
              <button
                type="submit"
                className="bg-blue-600 px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition"
              >
                ОТПРАВИТЬ
              </button>
            </form>

            <p className="mt-3 text-xs text-gray-300">
              *НАЖИМАЯ НА КНОПКУ, ВЫ ДАЁТЕ СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ
              ДАННЫХ И СОГЛАШАЕТЕСЬ С ПОЛИТИКОЙ КОНФИДЕНЦИАЛЬНОСТИ
            </p>
          </div>
        </div>


        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-t border-white/30 pt-10 pb-6">
          {/* Catalog */}
          <div>
            <h3 className="font-bold mb-3">КАТАЛОГ ТОВАРОВ</h3>
            <ul className="space-y-2 text-sm">
              <li>КАРДИО ТРЕНАЖЕРЫ</li>
              <li>COMPOSITE STRENGTH</li>
              <li>TRUE STRETCH</li>
              <li>САЙКЛИНГ</li>
              <li>ГРУППОВЫЕ ТРЕНИРОВКИ</li>
              <li>СИЛОВЫЕ ТРЕНАЖЕРЫ</li>
              <li>КОНСОЛИ</li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-bold mb-3">ИНФОРМАЦИЯ</h3>
            <ul className="space-y-2 text-sm">
              <li>О БРЕНДЕ</li>
              <li>ПРЕИМУЩЕСТВА</li>
              <li>ОТКРЫТЬ КЛУБ</li>
              <li>ПРОДУКЦИЯ</li>
              <li>КОНТАКТЫ</li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-bold mb-3">КОНТАКТЫ</h3>
            <ul className="space-y-2 text-sm">
              <li>ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</li>
              <li>КОНТАКТЫ</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold mb-3">ПОДПИСАТЬСЯ НА НОВОСТИ И АКЦИИ</h3>
            <form className="flex">
              <input
                type="email"
                placeholder="E-MAIL"
                className="p-3 rounded-l-md text-black flex-1"
              />
              <button className="bg-yellow-400 px-4 rounded-r-md font-bold text-black hover:bg-yellow-500 transition">
                →
              </button>
            </form>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:opacity-80">
                <i className="fab fa-facebook text-2xl"></i>
              </a>
              <a href="#" className="hover:opacity-80">
                <i className="fab fa-instagram text-2xl"></i>
              </a>
              <a href="#" className="hover:opacity-80">
                <i className="fab fa-youtube text-2xl"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-white/30 mt-6 pt-4 text-center text-sm">
          © TRUE FITNESS
        </div>
      </div>
    </footer>
  );
};

export default Footer;
