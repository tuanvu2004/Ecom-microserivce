"use client";

import { Utensils, Microwave, CookingPot, Soup, Grid2x2, Milk } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

interface Category {
  name: string;
  slug: string;
}

const hardcodedCategories = [
  { name: "Tất cả", icon: <Grid2x2 className="w-4 h-4" />, slug: null },
  { name: "Đồ sơ chế", icon: <Utensils className="w-4 h-4" />, slug: "do-so-che" },
  { name: "Điện tử điện lạnh", icon: <Microwave className="w-4 h-4" />, slug: "dien-tu-dien-lanh" },
  { name: "Đồ gia dụng", icon: <CookingPot className="w-4 h-4" />, slug: "do-gia-dung" },
  { name: "Dụng cụ ăn uống", icon: <Soup className="w-4 h-4" />, slug: "dung-cu-an-uong" },
  { name: "Đồ dùng nhà bếp", icon: <Milk className="w-4 h-4" />, slug: "do-dung-nha-bep" },
];

const iconMap: Record<string, React.ReactNode> = {
  "do-so-che": <Utensils className="w-4 h-4" />,
  "dien-tu-dien-lanh": <Microwave className="w-4 h-4" />,
  "do-gia-dung": <CookingPot className="w-4 h-4" />,
  "dung-cu-an-uong": <Soup className="w-4 h-4" />,
  "do-dung-nha-bep": <Milk className="w-4 h-4" />,
};

const Categories = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const selectedCategory = searchParams.get("category");

  const [dynamicCategories, setDynamicCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/categories")
      .then(res => res.json())
      .then(data => {
        setDynamicCategories(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi tải danh mục:", err);
        setLoading(false);
      });
  }, []);

  const handleChange = useCallback((slug: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");
    if (!slug) {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    router.push(`${pathname}?${params.toString()}`);
  }, [searchParams, router, pathname]);

  const allSlugs = new Set(hardcodedCategories.map(cat => cat.slug).filter(Boolean));
  const newCategories = dynamicCategories.filter(cat => !allSlugs.has(cat.slug));

  const allCategories = [
    ...hardcodedCategories,
    ...newCategories.map(cat => ({
      name: cat.name,
      slug: cat.slug,
      icon: iconMap[cat.slug as string] || <Grid2x2 className="w-4 h-4" />, 
    })),
  ];

  if (loading) {
    return <div className="p-4 text-center text-gray-500">Đang tải danh mục...</div>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 bg-gray-100 p-2 rounded-lg mb-4 text-sm">
      {allCategories.map(cat => (
        <div
          key={cat.slug ?? "all"}
          className={`flex items-center justify-center gap-2 cursor-pointer px-2 py-1 rounded-md transition-all ${
            (cat.slug === selectedCategory || (!cat.slug && !selectedCategory))
              ? "bg-white shadow-sm font-bold"
              : "text-gray-600 hover:bg-gray-200"
          }`}
          onClick={() => handleChange(cat.slug)}
        >
          {cat.icon}
          <span>{cat.name}</span>
        </div>
      ))}
    </div>
  );
};

export default Categories;