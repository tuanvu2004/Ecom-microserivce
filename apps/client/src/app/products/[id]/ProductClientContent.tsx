"use client";

import type { ProductType } from "@repo/types";
import { formatCurrency } from "@/src/lib/utils";
import Image from "next/image";
import React, { useState } from 'react';
import StarRating from "../../../components/StarRating";
import QuantitySelector from "../../../components/QuantitySelector";
import { Plus, ShoppingCart } from "lucide-react";
import useCartStore, { CartItemType } from "@/src/stores/cartStore";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

interface Props {
    product: ProductType;
}

const ProductClientContent = ({ product }: Props) => {
    const router = useRouter();
    const { addToCart } = useCartStore();

    const mainImgSrc = (product.images as any)?.main || "";
    const galleryImg = (product.images as any)?.gallery || [];
    const allImages = [mainImgSrc, ...galleryImg];

    const [mainImage, setMainImage] = useState(mainImgSrc);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCard = () => {
        addToCart({ ...product, quantity } as CartItemType);
        toast.success(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
    };

    const handleBuyNow = () => {
        addToCart({ ...product, quantity } as CartItemType);
        router.push('/cart');
    };

    return (
        <div className='flex flex-col gap-8 lg:flex-row md:gap-16 m-8 container mx-auto p-4'>
            {/* HÌNH ẢNH */}
            <div className="w-full lg:w-5/12 flex flex-col gap-4">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border-2 border-gray-200 shadow-xl bg-white">
                    <Image
                        src={mainImage}
                        alt={product.name}
                        fill
                        className="object-contain p-6 transition-opacity duration-300"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority
                    />
                </div>

                <div className="grid grid-cols-5 gap-3 pb-2">
                    {allImages.map((imgUrl, index) => (
                        <div
                            key={index}
                            onClick={() => setMainImage(imgUrl)}
                            className={`relative aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all 
                            ${mainImage === imgUrl ? 'border-red-600 shadow-lg' : 'border-gray-300 hover:border-gray-500'}`}>
                            <Image src={imgUrl} alt="thumb" fill className="object-contain p-1" />
                        </div>
                    ))}
                </div>

                {/* Thông số kỹ thuật */}
                <div className="mt-4 p-4 border border-gray-200 rounded-lg bg-white shadow-md">
                    <h3 className="text-xl font-bold mb-3 text-gray-800">Thông số kỹ thuật</h3>
                    <table className="w-full text-sm text-left border-collapse">
                        <tbody>
                            {Object.entries(product.features || {}).map(([key, value], index) => (
                                <tr key={key} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} border-b border-gray-100`}>
                                    <td className="px-4 py-3 font-medium w-1/3 text-gray-600">{key}</td>
                                    <td className="px-4 py-3 w-2/3 text-gray-800">{String(value)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/*  THÔNG TIN CHI TIẾT */}
            <div className="w-full lg:w-7/12 flex flex-col gap-4">
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-1">
                        <StarRating rating={product.rating ?? 0} size={4} />
                        <span className="text-sm text-gray-600 ml-1">({product.rating ?? 0})</span>
                    </div>
                    <span className="text-gray-500 font-medium">| Mã SP: {product.code}</span>
                </div>

                <hr className="my-1" />

                <div className="flex flex-row items-center gap-4">
                    <p className="font-extrabold text-2xl text-red-600">{formatCurrency(product.price)}</p>
                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                        <p className="text-sm text-gray-500 line-through pt-1">{formatCurrency(product.compareAtPrice)}</p>
                    )}
                </div>

                <p className="text-base text-gray-700 leading-relaxed">{product.description}</p>

                <div className="flex items-center space-x-4 mt-4">
                    <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
                </div>

                <div className="flex flex-row gap-4 mt-6">
                    <button onClick={handleAddToCard} className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl shadow hover:bg-gray-700 transition-all">
                        <Plus className="w-5 h-5" />
                        <span className="font-medium">Thêm vào giỏ</span>
                    </button>
                    <button onClick={handleBuyNow} className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition-all">
                        <ShoppingCart className="w-5 h-5" />
                        <span className="font-medium">Mua ngay</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductClientContent;