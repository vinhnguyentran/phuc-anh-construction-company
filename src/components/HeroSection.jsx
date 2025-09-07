import React from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
const HeroSection = () => {
  return (
    <>
      <div className="flex flex-col items-center mt-6 lg:mt-20">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl tracking-wide text-center">
          <span className="bg-gradient-to-r from-yellow-500 to-red-600 text-transparent bg-clip-text">
            Xây dựng bền vững,
          </span>{" "}
          kiến tạo không gian sống hoàn hảo
        </h1>
        <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
          Chúng tôi chuyên thiết kế và thi công xây dựng uy tín, mang đến công
          trình chất lượng, thẩm mỹ và bền vững. Đồng hành cùng bạn kiến tạo
          không gian sống và làm việc hoàn hảo.
        </p>
        <div className="flex justify-center my-10">
          <a
            href="#"
            className="bg-gradient-to-r from-yellow-500 to-red-500 py-3 px-4 mx-3 rounded-md"
          >
            Thông tin thêm
          </a>
        </div>
      </div>
      <div className="flex mt-10 justify-center">
        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-1/3 border border-red-500 shadow-yellow-700 mx-2 my-4"
        >
          <source src={video1} type="video/mp4" />
          Your browser do not support this video
        </video>
        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-1/3 border border-red-500 shadow-yellow-700 mx-2 my-4"
        >
          <source src={video2} type="video/mp4" />
          Your browser do not support this video
        </video>
      </div>
    </>
  );
};

export default HeroSection;
