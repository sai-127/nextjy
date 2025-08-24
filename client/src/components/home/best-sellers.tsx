import ProductGrid from "@/components/product/product-grid";

export default function BestSellers() {
  return (
    <section className="py-16 bg-charcoal" data-testid="best-sellers">
      <div className="container mx-auto px-4">
        <ProductGrid 
          filters={{ bestseller: true, limit: 8 }}
          showBestSellerBadge={true}
          title="BEST SELLERS IN AHMEDABAD"
        />
      </div>
    </section>
  );
}
