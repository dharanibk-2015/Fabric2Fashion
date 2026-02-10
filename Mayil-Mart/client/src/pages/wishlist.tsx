import { useWishlist } from "@/lib/hooks/useWishlist";
import { ProductCard, Product } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, HeartOff, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/context";
import { useState } from "react";
import { toast } from "sonner";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<{[key: number]: string}>({});
  const [isAddingToCart, setIsAddingToCart] = useState<{[key: number]: boolean}>({});

  const handleAddToCart = async (product: Product) => {
    if (!selectedSizes[product.id]) {
      toast.error('Please select a size');
      return;
    }

    setIsAddingToCart(prev => ({ ...prev, [product.id]: true }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      addToCart(product, selectedSizes[product.id]);
      toast.success(`${product.name} added to cart`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add item to cart');
    } finally {
      setIsAddingToCart(prev => ({ ...prev, [product.id]: false }));
    }
  };

  const handleSizeChange = (productId: number, size: string) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Your Wishlist</h1>
            <p className="text-muted-foreground">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} in wishlist
            </p>
          </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <HeartOff className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6 max-w-md">
            Looks like you haven't added anything to your wishlist yet. Start shopping to add items you love!
          </p>
          <Button asChild>
            <Link href="/products">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Continue Shopping
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((product: Product) => (
            <div key={product.id} className="relative group">
              <ProductCard product={product} />
              <div className="absolute top-2 right-2 flex flex-col gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-white/90 hover:bg-white"
                  onClick={() => removeFromWishlist(product.id)}
                >
                  <HeartOff className="h-4 w-4 text-destructive" />
                </Button>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <select
                    className="w-full text-sm p-1 border rounded bg-white/90"
                    value={selectedSizes[product.id] || ''}
                    onChange={(e) => handleSizeChange(product.id, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <option value="">Select size</option>
                    {['S', 'M', 'L', 'XL'].map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="w-full mt-1 text-xs"
                    disabled={!selectedSizes[product.id] || isAddingToCart[product.id]}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                  >
                    {isAddingToCart[product.id] ? (
                      'Adding...'
                    ) : (
                      <>
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
