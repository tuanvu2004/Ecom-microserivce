"use client"

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { fetchData } from './ProductList';
import type { ProductType } from "@repo/types";

const FeaturedProducts = () => {
    const [top4Products, setTop4Products] = useState<ProductType[]>([]);

    useEffect(() => {
        const load = async () => {
            const data = await fetchData({ params: "homepage" });
            const sorted = [...data]
                .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
                .slice(0, 4);
            setTop4Products(sorted);
        };
        load();
    }, []);

    return (
        <section className="py-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase mb-8 border-b-2 border-yellow-500 font-serif text-[#375736] w-fit mx-auto">
                Sản phẩm nổi bật
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {top4Products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
            <Link href="/products" className="flex justify-end mt-4 hover:underline text-gray-500">
                ✨ Xem thêm sản phẩm ✨
            </Link>
        </section>
    );
};

export default FeaturedProducts;