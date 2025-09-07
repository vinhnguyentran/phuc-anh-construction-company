import React from "react";
import { features } from "../constants";

const ServiceSection = () => {
  return (
    <div className="relative mt-20 border-b border-neutral-800 min-h-[800px]">
      <div className="text-center">
        <span className="bg-neutral-800 text-orange-500 rounded-full h-6 text-sm  uppercase px-2 py-1 font-bold">
          Dịch Vụ
        </span>
        <h2 className="text-3xl lg:text-6xl sm:text-5xl mt-10 lg:mt-20 tracking-wide">
          Chất lượng dịch vụ
          <span className="bg-gradient-to-r from-yellow-500 to-orange-800 bg-clip-text text-transparent">
            {" "}
            tạo niềm tin
          </span>
        </h2>
      </div>
      <div className="flex flex-wrap mt-10 lg:mt-20">
        {features.map((feature, index) => (
          <div key={index} className="w-full sm-1/2 lg:w-1/3">
            <div className="flex">
              <div className="flex mx-6 h-10 w-10 p-2 bg-neutral-900 text-yellow-500 justify-center items-center rounded-full">
                {feature.icon}
              </div>
              <div>
                <h5 className="mt-1 mb-6 text-xl">{feature.text}</h5>
                <p className="text-md p-2 mb-20 text-neutral-500">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSection;
