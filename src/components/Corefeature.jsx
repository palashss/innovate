import React from 'react'
import pic from "../assets/cor1.png"
import pic2 from "../assets/cor2.png"
import pic3 from "../assets/cor3.png"
import pic4 from "../assets/cor4png.png"
function Corefeature() {
  return (
    <>
      <div className="lg:py-10 md:py-10 py-8 px-2">
        <div className=" max-w-[1320px] mx-auto">
          <div className="">
            <h2 className=" text-[#29313D] leading-[140%] md:w-[500px] sm:w-[400px]  lg:pb-[60px] text-[30px] sm:text-[40px] md:text-[40px] lg:text-[48px] lg:w-[600px] mx-auto font-semibold text-center">
              Provide awsome service with our tools
            </h2>
          </div>
          <div className="flex justify-between flex-wrap">
            <div className="lg:w-[48%] md:w-full">
              <p className="text-[17px] lg:text-start lg:w-full pt-5 lg:pt-[37px] sm:w-[600px]  mx-auto sm:mx-auto md:w-[700px] md:mx-auto   font-normal text-center leading-[200%] sm:pb-5 pb-4 md:pb-10 lg:pb-[90px]">
                With over 25 years of experience, we have crafted thousands of strategic discovery process that enables us to peel back the layers which enable us to understand.
              </p>
              <img className="md:flex md: mx-auto" src={pic} alt="" />
            </div>
                   <div className="lg:w-[48%] w-full sm:w-full md:w-full lg:pt-0 pt-20 px-3 lg:px-0 sm:pt-20">
            <div className="flex  tolls-card-main flex-col gap-[36px]">
              <div className="bg-[#F0EDFF] rounded-[20px] flex gap-[40px] py-[36px] pl-[36px]">
                <div>   
                  <img src={pic2} alt="" />
                </div>
                <div>
                  <h3 className="pb-[12px] font-semibold md:text-[25px] lg:text-[28px]">
                    SEO Consultancy
                  </h3>
                  <p className="lg:w-[300px]">
                    Nam libero tempore, cum soluta nobis est eligendi optio
                    cumque
                  </p>
                </div>
              </div>
              <div className="bg-[#FEF6EC] rounded-[20px] flex gap-[40px] py-[36px] pl-[36px]">
                <div>
                  <img src={pic3} alt="" />
                </div>
                <div>
                  <h3 className="pb-[12px] font-semibold md:text-[25px] lg:text-[28px]">
                    Competitor analysis
                  </h3>
                  <p className="lg:w-[300px]">
                    Nam libero tempore, cum soluta nobis est eligendi optio
                    cumque
                  </p>
                </div>
              </div>

              <div className="bg-[#E8FCF2] rounded-[20px] flex gap-[40px] py-[36px] pl-[36px]">
                <div>
                  <img src={pic4} alt="" />
                </div>
                <div>
                  <h3 className="pb-[12px] md:text-[25px] font-semibold lg:text-[28px]">
                    Social media marketing
                  </h3>
                  <p className="lg:w-[300px]">
                    Nam libero tempore, cum soluta nobis est eligendi optio
                    cumque
                  </p>
                </div>
              </div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </>
  )
}

export default Corefeature