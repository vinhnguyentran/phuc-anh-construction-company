export default function Footer() {
  return (
    <footer className="bg-neutral-700/80 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & Giới thiệu */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">
            Công ty TNHH Sản Xuất Thương Mại Dịch Vụ Xây Dựng Phúc Anh
          </h2>
          <p>
            Chuyên thiết kế, thi công, xây dựng, nâng cấp, tân trang và sửa chữa
            công trình. Cam kết chất lượng – Uy tín – Tiến độ.
          </p>
        </div>

        {/* Dịch vụ */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Dịch vụ</h3>
          <ul className="space-y-2">
            <li>Thiết kế kiến trúc</li>
            <li>Thi công xây dựng</li>
            <li>Nâng cấp & cải tạo</li>
            <li>Sửa chữa công trình</li>
          </ul>
        </div>

        {/* Thông tin liên hệ */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Liên hệ
          </h3>
          <ul className="space-y-2">
            <li>📍 Số 160, Đường Số 2, KP.18, P.Bình Tân, TP.HCM</li>
            <li>📞 0976567272</li>
            <li>✉️ phuc.anhConstruction@gmail.com</li>
          </ul>
        </div>

        {/* Liên kết nhanh */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Liên kết nhanh
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="/gioi-thieu" className="hover:text-white">
                Giới thiệu
              </a>
            </li>
            <li>
              <a href="/du-an" className="hover:text-white">
                Dự án
              </a>
            </li>
            <li>
              <a href="/dich-vu" className="hover:text-white">
                Dịch vụ
              </a>
            </li>
            <li>
              <a href="/lien-he" className="hover:text-white">
                Liên hệ
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bản quyền */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Công ty TNHH Sản Xuất Thương Mại Dịch Vụ Xây Dựng Phúc Anh. All rights reserved.
      </div>
    </footer>
  );
}
