import type { ProductType } from "@repo/types";
import ProductClientContent from "./ProductClientContent";

const fetchProduct = async (id: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL;
    const res = await fetch(`${baseUrl}/products/${id}`, {
        cache: 'no-store' 
    });
    if (!res.ok) return null;
    return res.json();
}

export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const product: ProductType = await fetchProduct(id);
    if (!product) return { title: "Product Not Found" };

    return {
        title: product.name,
        description: product.description,
    };
};

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product: ProductType = await fetchProduct(id);

    if (!product) {
        return <div className="p-20 text-center text-xl">Sản phẩm không tồn tại!</div>;
    }

    return <ProductClientContent product={product} />;
}