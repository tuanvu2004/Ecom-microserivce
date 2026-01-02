import ProductLayout from "../../components/ProductLayout";

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProductLayout>
      <div className="flex flex-col min-h-[75vh]">
        <main className="flex-1">
          {children}
        </main>
      </div>
    </ProductLayout>
  );
}
