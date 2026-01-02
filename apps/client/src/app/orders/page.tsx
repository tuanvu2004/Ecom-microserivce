import { auth } from "@clerk/nextjs/server";
import { OrderType } from "@repo/types";

const fetchOrders = async () => {
  const { getToken } = await auth();
  const token = await getToken();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ORDER_SERVICE_URL}/user-orders`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const data: OrderType[] = await res.json();
  return data;
};

const OrdersPage = async () => {
  const orders = await fetchOrders();
  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-10 text-center">
        <p className="text-gray-500">Bạn chưa có đơn hàng nào!</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 min-h-[70vh]">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Đơn hàng của bạn</h1>

      <ul className="grid gap-6">
        {orders.map((order) => (
          <li
            key={order._id}
            className="flex flex-col md:flex-row justify-between border-2 border-gray-100 p-6 rounded-xl shadow-sm bg-white hover:border-blue-200 transition-colors"
          >
            {/* Thông tin cơ bản */}
            <div className="space-y-4 md:w-1/4">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase">Mã đơn hàng</span>
                <p className="font-mono text-sm text-blue-600 font-medium">{order._id}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase">Ngày đặt</span>
                <p className="text-sm font-medium">
                  {order.createdAt && new Date(order.createdAt).toLocaleDateString("vi-VN")}
                </p>
              </div>
            </div>

            {/* Danh sách sản phẩm  */}
            <div className="mt-4 md:mt-0 md:w-2/5 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
              <span className="text-xs font-semibold text-gray-400 uppercase block mb-2">Sản phẩm</span>
              <div className="space-y-3">
                {order.products?.map((product, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="bg-gray-100 text-gray-700 text-xs font-bold px-2 py-1 rounded">
                      {product.quantity}
                    </span>
                    <p className="text-sm text-gray-700 leading-relaxed font-medium">
                      {product.name}
                    </p>
                  </div>
                )) || <p className="text-sm text-gray-400">-</p>}
              </div>
            </div>

            {/* Tổng tiền và trạng thái */}
            <div className="mt-4 md:mt-0 md:w-1/4 flex flex-col items-end justify-between border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 text-right">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase">Tổng thanh toán</span>
                <p className="text-xl font-bold text-red-600">
                  {order.amount.toLocaleString("vi-VN")} ₫
                </p>
              </div>
              
              <div className="mt-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                  order.status === "success" 
                    ? "bg-green-100 text-green-700" 
                    : "bg-red-100 text-red-700"
                }`}>
                  {order.status === "success" ? "HOÀN TẤT" : "THẤT BẠI"}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrdersPage;