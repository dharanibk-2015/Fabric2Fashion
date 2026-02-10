import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Eye, Heart, HeartOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuickView } from "@/components/QuickView";
import { useWishlist } from "@/lib/hooks/useWishlist";

export interface Product {
  id: number;
  name: string;
  category: string;
  subcategory?: string;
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
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    setIsWishlisted(isInWishlist(product.id));
  }, [product.id, isInWishlist]);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    setIsWishlisted(!isWishlisted);
  };

  return (
    <>
      <div className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-lg bg-card h-full flex flex-col">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted group">
          {/* Wishlist Button - Top Right */}
          <Button 
            variant="ghost" 
            size="icon"
            className={`absolute top-2 right-2 z-10 rounded-full bg-white/90 hover:bg-white transition-all ${isWishlisted ? 'text-red-500 hover:text-red-600' : 'text-gray-600 hover:text-gray-900'}`}
            onClick={handleWishlistToggle}
          >
            {isWishlisted ? (
              <Heart className="h-5 w-5 fill-current" />
            ) : (
              <Heart className="h-5 w-5" />
            )}
          </Button>

          {/* Product Image */}
          <Link href={`/product/${product.id}`}>
            <img 
              src={product.image} 
              alt={product.name}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 cursor-pointer"
            />
          </Link>
          
          {/* Quick View Button - Center on Hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <Button 
              variant="secondary" 
              size="sm"
              className="bg-white hover:bg-white/90 text-primary shadow-lg"
              onClick={(e) => {
                e.preventDefault();
                setShowQuickView(true);
              }}
            >
              <Eye className="h-4 w-4 mr-2" /> Quick View
            </Button>
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</p>
            {product.subcategory && (
              <p className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{product.subcategory}</p>
            )}
          </div>
          <Link href={`/product/${product.id}`}>
            <h3 className="font-serif text-lg font-medium leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-1 cursor-pointer">
              {product.name}
            </h3>
          </Link>
          <p className="font-bold text-primary mt-auto">
            {product.price !== undefined ? `₹${product.price.toLocaleString('en-IN')}` : 'Price not available'}
          </p>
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
