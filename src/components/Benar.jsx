import React from 'react'
import benar from "../assets/benarimg.png"
import benar1 from "../assets/ban1.png"
import benar2 from "../assets/ban2.png"
import benar3 from "../assets/ban3.png"
import "./benar.css"

function Benar() {
    return (
        <section className=" overflow-hidden">
            <div className="py-[0px] pb-10 lg:pb-0 bg-cover bg-no-repeat " style={{ backgroundImage: `url(${benar})` }}>
                <div className=" max-w-[1320px] mx-auto">
                    <div className="text-center textmaindiv  md:pt-[100px] sm:pt-[200px] lg:pt-[200px] lg:pb-[0px]">
                        <div className="flex justify-center gap-3 text-white">
                            <button className="border-[1px] border-whte py-[10px] px-[15px] rounded-[5px] gap-[20px]">
                                SEO
                            </button>
                            <button className="border-[1px] border-whte py-[10px] px-[15px] rounded-[5px]">
                                SMM
                            </button>
                            <button className="border-[1px] border-whte py-[10px] px-[15px] rounded-[5px]">
                                SRO
                            </button>
                        </div>
                        <h1 className="text-white pt-[30px] leading-[130%] pb-[20px] md:text-[40px] text-[35px] lg:text-[64px] mx-auto font-bold lg:w-[850px]">
                            Guaranteed increase of your website sales
                        </h1>
                        <p className="text-white w-auto text-[18px] pb-[48px] leading-[200%] mx-auto font-normal lg:w-[750px]">
                            With over 25 years of experience, we have crafted thousands of strategic discovery process that enables us to peel back the layers which enable us to understand.
                        </p>
                        <div className="lg:block md:block sm:block justify-center flex">
                            <input
                                className="py-[30px] px-3 text-[16px] font-normal focus:outline-none rounded-l-[15px] text-black bg-white md:pl-[20px] lg:pl-[30px] lg:pr-[227px]"
                                type="text"
                                placeholder="paste your website links"
                            />
                            <button className="lg:py-[30px] text-white md:py-[25] sm:py-[30px] rounded-r-[15px] px-4 md:px-[25px] sm:px-[25px] lg:px-[30px] bg-[#6A55EA]">
                                Analyze website
                            </button>
                        </div>                     
                    </div>
                </div>
                      <div className="sm:hidden banall xs:hidden md:hidden lg:block relative">
                            <img className="w-full bg-cover bg-no-repeat" src={benar3} alt="" />
                            <img
                                className="w-full animaone absolute top-0 left-0 bg-cover bg-no-repeat"
                                src={benar2}
                                alt=""
                            />
                            <img
                                className="w-full animatwo absolute top-30 left-0 bg-cover bg-no-repeat"
                                src={benar1}
                                alt=""
                            />
                        </div>

            </div>
        </section>
    )
}

export default Benar