"use client"

import Link from "next/link";
import type { ProductType } from "@repo/types"; 
import { formatCurrency } from "../lib/utils"; 
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import useCartStore from "../stores/cartStore";
import { toast } from 'react-toastify';
import StarRating from "./StarRating";
import React from "react";

const ProductCard: React.FC<{ product: ProductType }> = ({ product }) => {
  const { addToCart } = useCartStore();

  const handleAddToCart = () => {
    addToCart({ ...product, quantity: 1 });
    toast.success(`Đã thêm sản phẩm ${product.name} vào giỏ hàng!`);
  };

  const imagesData = product.images as any;
  const mainImage = imagesData?.main || "/placeholder.png";

  return (
    <div className='block shadow-lg rounded-xl overflow-hidden group hover:shadow-2xl transition-all duration-300 bg-white border border-gray-100'>
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square p-2 w-full">
          <Image
            src={mainImage}
            alt={product.name}
            fill
            className="object-contain transform scale-90 transition-transform duration-300 group-hover:scale-95"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <div className="px-4 pt-4">
          <h1 className="font-semibold text-lg h-16 overflow-hidden text-black group-hover:text-red-600 transition-colors">
            {product.name}
          </h1>
        </div>
      </Link>

      <div className="flex flex-col gap-2 px-4 py-4 pt-1">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-gray-800">
            Mã: <span className="font-medium text-gray-800">{product.code}</span>
          </p>
          <div className="flex items-center gap-1">
            <StarRating rating={product.rating ?? 0} size={4} />
            <span className="text-sm text-gray-600 ml-1">({product.rating ?? 0})</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-row items-center gap-4">
            <p className="font-extrabold text-xl text-red-600">
              {formatCurrency(product.price)}
            </p>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <p className="text-m text-gray-600 line-through pt-2">
                {formatCurrency(product.compareAtPrice)}
              </p>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            type="button"
            className="bg-black text-white p-2 rounded-full shadow-md hover:bg-red-700 transition-colors cursor-pointer transform hover:scale-110"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductCard);