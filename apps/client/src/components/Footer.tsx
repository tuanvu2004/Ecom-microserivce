import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div className='flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-800 p-8'>
      {/* CỘT LOGO & BẢN QUYỀN */}
      <div className="flex flex-col gap-4 items-center md:items-start">
        <Link href="/" className="flex items-center -ml-2">
          <Image
            src="/logo.png"
            alt="An Nguyen Home"
            width={36} height={36}
            className="w-6 h-6 md:w-9 md:h-9"
          />
          <p className="hidden md:block text-md font-medium tracking-wider text-white ml-2">
            An Nguyen Home.
          </p>
        </Link>
        <div className="text-center md:text-left">
          <p className="text-sm text-gray-400">© 2025 An Nguyen Home.</p>
          <p className="text-sm text-gray-400">Bảo lưu mọi quyền.</p>
        </div>
      </div>

      {/* CỘT CHÍNH SÁCH */}
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50 font-semibold">Quy định & Chính sách</p>
        <Link href="/" className="hover:text-white transition-colors">Trang chủ</Link>
        <Link href="/" className="hover:text-white transition-colors">Điều khoản dịch vụ</Link>
        <Link href="/" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
        <Link href="/" className="hover:text-white transition-colors">Liên hệ</Link>
      </div>

      {/* CỘT MUA SẮM */}
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50 font-semibold">Cửa hàng</p>
        <Link href="/" className="hover:text-white transition-colors">Tất cả sản phẩm</Link>
        <Link href="/" className="hover:text-white transition-colors">Hàng mới về</Link>
        <Link href="/" className="hover:text-white transition-colors">Bán chạy nhất</Link>
        <Link href="/" className="hover:text-white transition-colors">Khuyến mãi</Link>
      </div>

      {/* CỘT THÔNG TIN */}
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50 font-semibold">Về chúng tôi</p>
        <Link href="/" className="hover:text-white transition-colors">Giới thiệu</Link>
        <Link href="/" className="hover:text-white transition-colors">Tin tức & Blog</Link>
        <Link href="/" className="hover:text-white transition-colors">Chương trình CTV</Link>
      </div>
    </div>
  );
};

export default Footer;