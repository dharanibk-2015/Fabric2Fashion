import { Link } from "wouter";
import { useState } from "react";
import { Eye, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuickView } from "@/components/QuickView";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  sizes?: string[];
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [showQuickView, setShowQuickView] = useState(false);

  return (
    <>
      <div className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-lg bg-card h-full flex flex-col">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <Link href={`/product/${product.id}`}>
            <img 
              src={product.image} 
              alt={product.name}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 cursor-pointer"
            />
          </Link>
          
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <Button 
              variant="secondary" 
              size="sm"
              className="bg-white hover:bg-white/90 text-primary shadow-lg"
              onClick={() => setShowQuickView(true)}
            >
              <Eye className="h-4 w-4 mr-2" /> Quick View
            </Button>
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{product.category}</p>
          <Link href={`/product/${product.id}`}>
            <h3 className="font-serif text-lg font-medium leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-1 cursor-pointer">
              {product.name}
            </h3>
          </Link>
          <p className="font-bold text-primary mt-auto">₹{product.price.toLocaleString('en-IN')}</p>
        </div>
      </div>
      
      <QuickView 
        product={product} 
        open={showQuickView} 
        onOpenChange={setShowQuickView} 
      />
    </>
  );
}
