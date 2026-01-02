import { ProductsType } from "@repo/types";
import { columns } from "./columns";
import { DataTable } from "./data-table";

const getData = async (): Promise<ProductsType> => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL}/products`,
      { cache: "no-store" } 
    );

    if (!res.ok) {
      throw new Error("Không thể kết nối tới Product Service");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Lỗi Fetch Data:", error);
    return []; 
  }
};

const ProductPage = async () => {
  const data = await getData();

  return (
    <div className="p-6">
      <div className="mb-8 px-4 py-4 bg-secondary rounded-md flex justify-between items-center">
        <h1 className="font-bold text-xl">Danh sách sản phẩm</h1>
        <p className="text-sm text-muted-foreground">
          Tổng số: {data.length} sản phẩm
        </p>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default ProductPage;