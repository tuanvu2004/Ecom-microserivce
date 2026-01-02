import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { auth } from "@clerk/nextjs/server";

interface ProductFromDB {
  id: string;
  name: string;
  price: number;
  images: { main: string };
}

interface OrderFromDB {
  _id: string;
  amount: number;
  email: string;
  status: string;
}

const CardList = async ({ title }: { title: string }) => {
  const { getToken } = await auth();
  const token = await getToken();

  let products: ProductFromDB[] = [];
  let orders: OrderFromDB[] = [];

  const isPopularProducts = title.toLowerCase().includes("sản phẩm");

  try {
    const baseUrl = isPopularProducts
      ? process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL
      : process.env.NEXT_PUBLIC_ORDER_SERVICE_URL;

    const endpoint = isPopularProducts
      ? "/products?limit=5&popular=true"
      : "/orders?limit=10&sort=-createdAt";

    const res = await fetch(`${baseUrl}${endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error("Không thể kết nối API");

    const json = await res.json();
    const data = json.data || json;

    if (isPopularProducts) {
      products = Array.isArray(data) ? data : [];
    } else {
      orders = Array.isArray(data) ? data : [];
    }
  } catch (error) {
    console.error(`Lỗi tải dữ liệu cho ${title}:`, error);
  }

  return (
    <div className="w-full">
      <h1 className="text-lg font-medium mb-4">{title}</h1>

      <div className="flex flex-col gap-3">
        {isPopularProducts ? (
          /* --- HIỂN THỊ DANH SÁCH SẢN PHẨM --- */
          products.length > 0 ? (
            products.map((item, index) => (
              <Card
                key={`prod-${item.id || index}`}
                className="flex flex-row items-center justify-between gap-4 p-4 border-none shadow-sm hover:bg-accent/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg relative overflow-hidden bg-secondary shrink-0">
                  <Image
                    src={item.images?.main || "https://img.clerk.com/static/placeholder.webp"}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                    unoptimized
                  />
                </div>

                <CardContent className="flex-1 p-0 overflow-hidden">
                  <CardTitle className="text-sm font-semibold truncate text-foreground">
                    {item.name}
                  </CardTitle>
                </CardContent>

                <CardFooter className="p-0 font-bold text-sm shrink-0">
                  {(item.price / 1000).toLocaleString("vi-VN")}K ₫
                </CardFooter>
              </Card>
            ))
          ) : (
            <p className="text-sm text-muted-foreground italic">Chưa có sản phẩm nào</p>
          )
        ) : (
          /* --- HIỂN THỊ DANH SÁCH ĐƠN HÀNG --- */
          orders.length > 0 ? (
            orders.slice(0, 5).map((item, index) => (
              <Card
                key={`ord-${item._id || index}`}
                className="flex flex-row items-center justify-between gap-4 p-4 border-none shadow-sm hover:bg-accent/50 transition-colors"
              >
                <CardContent className="flex-1 p-0 overflow-hidden">
                  <CardTitle className="text-sm font-semibold text-foreground">
                    Thanh toán đơn hàng
                  </CardTitle>
                  <Badge variant="secondary" className="text-[10px] font-normal mt-1 block w-fit">
                    {item.email}
                  </Badge>
                </CardContent>

                <CardFooter className="p-0 font-bold text-sm text-emerald-500 shrink-0">
                  +{(item.amount / 1000).toLocaleString("vi-VN")}K ₫
                </CardFooter>
              </Card>
            ))
          ) : (
            <p className="text-sm text-muted-foreground italic">Chưa có giao dịch nào</p>
          )
        )}
      </div>
    </div>
  );
};

export default CardList;