import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useRef } from "react";
import { useCart } from "@/lib/context";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, X, ZoomIn, ZoomOut } from "lucide-react";
import { Link } from "wouter";

interface Product {
  id: number;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  image: string;
  description: string;
  sizes?: string[];
}

interface QuickViewProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickView({ product, open, onOpenChange }: QuickViewProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const { toast } = useToast();

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "You must choose a size before adding to cart.",
        variant: "destructive",
      });
      return;
    }
    
    addToCart(product, selectedSize);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
    onOpenChange(false);
    setSelectedSize("");
    setZoomLevel(1);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current || !isZoomed) return;
    
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setMousePosition({ x, y });
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
    setZoomLevel(isZoomed ? 1 : 2.5);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 gap-0 overflow-hidden">
        <DialogTitle className="sr-only">{product.name} - Quick View</DialogTitle>
        <div className="grid md:grid-cols-2">
          <div 
            ref={imageContainerRef}
            className="relative aspect-square bg-muted overflow-hidden cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => { setIsZoomed(false); setZoomLevel(1); }}
          >
            <img 
              src={product.image} 
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`
              }}
            />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button
                onClick={toggleZoom}
                className="h-10 w-10 rounded-full bg-white/90 flex items-center justify-center shadow-md hover:bg-white transition-colors"
              >
                {isZoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
              </button>
            </div>
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant="secondary">{product.category}</Badge>
              {product.subcategory && (
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">{product.subcategory}</Badge>
              )}
            </div>
          </div>
          
          <div className="p-6 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-serif font-bold text-primary">{product.name}</h2>
                <p className="text-2xl font-bold text-accent mt-2">
                  {product.price !== undefined ? `₹${product.price.toLocaleString('en-IN')}` : 'Price not available'}
                </p>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6 flex-1">{product.description}</p>
            
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-medium">Select Size</h3>
                  <Link href={`/product/${product.id}`} onClick={() => onOpenChange(false)}>
                    <span className="text-xs text-primary cursor-pointer hover:underline">Size Guide</span>
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 min-w-[48px] px-3 rounded-md border flex items-center justify-center transition-all text-sm ${
                        selectedSize === size 
                          ? "border-primary bg-primary text-primary-foreground" 
                          : "border-input hover:border-primary"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="space-y-3">
              <Button className="w-full h-12" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <Link href={`/product/${product.id}`} onClick={() => onOpenChange(false)}>
                <Button variant="outline" className="w-full">View Full Details</Button>
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
