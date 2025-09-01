import React from 'react'
import bgImg from "../assets/section-bg.png";
import img2 from "../assets/img2.svg"
import img3 from "../assets/img3.svg"
const Home = () => {
    return (
        <>
            <section
                className="relative w-full h-[500px] flex items-center justify-center"
                style={{
                    backgroundImage: `url(${bgImg})`,   
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                {/* Overlay (yarim qoraroq fon) */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* O‘rtadagi content */}
                <div className="relative z-10 text-center text-white px-4">
                    {/* Play tugmasi */}


                    {/* Asosiy matn */}
                    <h2 className="text-2xl md:text-4xl font-bold leading-snug">
                        TRUE FITNESS – ПРЕМИУМ <br />
                        ТРЕНАЖЕРЫ ИЗ США
                    </h2>
                </div>

                {/* Pastdagi ko‘k blok */}
                <div className="absolute bottom-0 left-0 right-0 bg-[#00AEEF] py-6 text-center">
                    <p className="text-white font-bold text-lg md:text-xl">
                        TRUE – ВЕДУЩИЙ МИРОВОЙ <br />
                        ПРОИЗВОДИТЕЛЬ ПРЕМИАЛЬНОГО ФИТНЕС ОБОРУДОВАНИЯ
                    </p>
                </div>
            </section>
            <section>
                <div>
                   <img className='w-full' src={img2} alt="" />
                </div>
            </section>  
            <section>
                <div className='flex items-center justify-center '>
                    <img className='w-full' src={img3} alt="" />
                </div>
            </section>
        </>
    )
}

export default Home