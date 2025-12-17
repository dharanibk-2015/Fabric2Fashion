import { Link, useLocation } from "wouter";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function ProductListing() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const categoryFilter = searchParams.get("category");
  const searchQuery = searchParams.get("search")?.toLowerCase();

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (categoryFilter && product.category !== categoryFilter) return false;
      
      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery) && !product.description.toLowerCase().includes(searchQuery)) return false;
      
      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      
      return true;
    });
  }, [categoryFilter, searchQuery, priceRange]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container py-8 px-4 md:px-6">
        <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">
            {categoryFilter ? `${categoryFilter}'s Collection` : 'All Products'}
          </span>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 space-y-6">
            <div>
              <h3 className="font-serif font-bold text-lg mb-4">Categories</h3>
              <div className="flex flex-col gap-2">
                <Link href="/products">
                  <Button variant={!categoryFilter ? "secondary" : "ghost"} className="justify-start w-full">All Products</Button>
                </Link>
                <Link href="/products?category=Men">
                  <Button variant={categoryFilter === "Men" ? "secondary" : "ghost"} className="justify-start w-full">Men</Button>
                </Link>
                <Link href="/products?category=Kids">
                  <Button variant={categoryFilter === "Kids" ? "secondary" : "ghost"} className="justify-start w-full">Kids</Button>
                </Link>
              </div>
            </div>
            
            <Separator />
            
            <div>
              <h3 className="font-serif font-bold text-lg mb-4">Price Range</h3>
              <div className="space-y-4">
                 <div className="flex items-center justify-between text-sm">
                   <span>₹0</span>
                   <span>₹20,000+</span>
                 </div>
                 {/* Simplified price filter for prototype */}
                 <div className="flex flex-col gap-2">
                   <Button variant="outline" size="sm" onClick={() => setPriceRange([0, 1000])} className={priceRange[1] === 1000 ? "border-primary bg-primary/5" : ""}>Under ₹1000</Button>
                   <Button variant="outline" size="sm" onClick={() => setPriceRange([1000, 5000])} className={priceRange[1] === 5000 ? "border-primary bg-primary/5" : ""}>₹1000 - ₹5000</Button>
                   <Button variant="outline" size="sm" onClick={() => setPriceRange([5000, 20000])} className={priceRange[0] === 5000 ? "border-primary bg-primary/5" : ""}>₹5000+</Button>
                   <Button variant="ghost" size="sm" onClick={() => setPriceRange([0, 20000])} className="text-muted-foreground">Reset</Button>
                 </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-3xl font-serif font-bold text-primary mb-2">
                {categoryFilter ? `${categoryFilter}'s Collection` : (searchQuery ? `Search Results for "${searchQuery}"` : 'All Products')}
              </h1>
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} results
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link href={`/product/${product.id}`} key={product.id}>
                    <div className="cursor-pointer">
                      <ProductCard product={product} />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-muted/20 rounded-lg">
                <p className="text-lg text-muted-foreground mb-4">No products found matching your criteria.</p>
                <Button onClick={() => setLocation("/products")}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
