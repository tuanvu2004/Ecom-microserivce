"use client";
import { useEffect, useState } from "react";
import { ProductType } from "@repo/types";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import Filter from "./Filter";

export const fetchData = async ({ category, sort, search, params }: any): Promise<ProductType[]> => {
  try {
    const query = new URLSearchParams();
    if (category && category !== "all") query.append("category", category);
    if (search) query.append("search", search);
    if (sort) query.append("sort", sort);
    if (params === "homepage") query.append("limit", "8");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL}/products?${query.toString()}`,
      { cache: 'no-store' }
    );
    return res.ok ? await res.json() : [];
  } catch (error) {
    return [];
  }
};

const ProductList = ({ category, params, sort, search }: any) => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchData({ category, sort, search, params });
      setProducts(data);
      setLoading(false);
    };
    load();
  }, [category, sort, search, params]);

  return (
    <div className="w-full">
      <Categories />
      {params === "products" && <Filter />}
      {loading ? (
        <div className="text-center py-20">Đang tải sản phẩm...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.length > 0 ? (
            products.map(p => <ProductCard key={p.id} product={p} />)
          ) : (
            <p className="col-span-full text-center py-10 text-gray-500">Không tìm thấy sản phẩm nào.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductList;