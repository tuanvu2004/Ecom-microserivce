import ProductList from "../../components/ProductList";

const ProductsPage = async ({ 
  searchParams 
}: { 
  searchParams: Promise<{ category: string, sort: string, search: string }> 
}) => {
  const resolvedParams = await searchParams;

  const category = resolvedParams.category || "all";
  const sort = resolvedParams.sort || "newest"; 
  const search = resolvedParams.search || "";

  return (
    <div className='mt-8 mb-8'>
      <ProductList 
        category={category} 
        sort={sort} 
        search={search} 
        params="products" 
      />
    </div>
  );
};

export default ProductsPage;