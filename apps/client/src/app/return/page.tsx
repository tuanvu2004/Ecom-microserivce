"use client"; // Chuyển sang Client Component để dùng được Store và useEffect

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import useCartStore from "@/src/stores/cartStore";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

const ReturnPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  
  const { clearCart } = useCartStore();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const verifyAndClear = async () => {
      if (!sessionId) return;

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_PAYMENT_SERVICE_URL}/sessions/${sessionId}`);
        const result = await res.json();
        setData(result);


        if (result.status === "complete" || result.paymentStatus === "paid") {
          clearCart(); 
          
          setTimeout(() => {
            router.push("/orders");
          }, 5000);
        }
      } catch (error) {
        console.error("Lỗi xác thực đơn hàng:", error);
      } finally {
        setLoading(false);
      }
    };

    verifyAndClear();
  }, [sessionId, clearCart, router]);

  if (!sessionId) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <XCircle className="w-12 h-12 text-red-500 mb-4" />
        <h1 className="text-xl font-bold">Không tìm thấy mã phiên thanh toán!</h1>
        <Link href="/" className="text-blue-500 underline mt-2">Quay lại trang chủ</Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-blue-500 mb-4" />
        <p className="text-gray-500">Đang xác nhận thanh toán và cập nhật giỏ hàng...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center max-w-md w-full text-center">
        {data?.paymentStatus === "paid" || data?.status === "complete" ? (
          <>
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-500 animate-bounce" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Thanh toán xong!</h1>
            <p className="text-gray-500 mb-6">
              Cảm ơn bạn! Giỏ hàng đã được dọn sạch. Đơn hàng của bạn đang được xử lý.
            </p>
          </>
        ) : (
          <>
            <XCircle className="w-12 h-12 text-yellow-500 mb-4" />
            <h1 className="text-2xl font-bold">Trạng thái: {data?.status}</h1>
            <p className="mb-6">Thanh toán chưa hoàn tất hoặc bị hủy.</p>
          </>
        )}

        <div className="flex flex-col gap-3 w-full">
          <Link 
            href="/orders" 
            className="bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-all"
          >
            Xem đơn hàng của bạn
          </Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-black transition-colors">
            Quay lại trang chính
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReturnPage;