import { useState } from "react";
import Logo from "../assets/logo.png"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);
    alert("Gửi thành công!");
  };

  return (
    <div className="flex flex-wrap justify-around items-center min-h-screen p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full sm:w-1/3 bg-gradient-to-r from-gray-300/50 to-gray-700/50 shadow-lg rounded-2xl p-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Liên hệ
        </h2>

        {/* Họ và Tên */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Họ và Tên</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nhập họ tên"
            required
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Nhập email"
            required
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
          />
        </div>

        {/* Nội dung */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Nội dung</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Nhập nội dung..."
            rows="4"
            required
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
          />
        </div>

        {/* Nút Gửi */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-yellow-500 to-orange-800 
          text-white font-semibold py-2 rounded-lg hover:shadow-xl/30 
          hover:shadow-lg hover:shadow-orange-300 hover:transition hover:duration-200
          hover:bg-gradient-to-r hover:from-orange-800 hover:to-yellow-500"
        >
          Gửi
        </button>
      </form>
      <div className="flex flex-col hidden md:block sm:w-1/3 text-center bg-gradient-to-r from-gray-300/50 to-gray-700/50 shadow-lg rounded-2xl p-6">
        <img src={Logo} alt="" className="w-full p-20"/>
        <p className="text-xl font-semibold bg-gradient-to-r from-yellow-300 to-orange-800 bg-clip-text text-transparent">Chúng tôi cung cấp dịch vụ thiết kế, thi công, xây dựng, nâng cấp, tân trang, sửa chữa với chất lượng vượt trội, đảm bảo thẩm mỹ, bền vững và đúng tiến độ.</p>
      </div>
    </div>
  );
}
