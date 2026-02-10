import { useRoute, Link } from "wouter";
import { products } from "@/lib/mockData";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/context";
import { useWishlist } from "@/lib/hooks/useWishlist";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Minus, Plus, ShoppingCart, Truck, ShieldCheck, Ruler, ZoomIn, Heart, HeartOff, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ProductCard } from "@/components/product-card";

const sizeGuideData = {
  men: {
    title: "Men's Size Guide",
    headers: ["Size", "Chest (inches)", "Waist (inches)", "Hip (inches)"],
    rows: [
      ["S", "36-38", "30-32", "36-38"],
      ["M", "38-40", "32-34", "38-40"],
      ["L", "40-42", "34-36", "40-42"],
      ["XL", "42-44", "36-38", "42-44"],
      ["XXL", "44-46", "38-40", "44-46"],
    ],
    pants: {
      headers: ["Size", "Waist (inches)", "Length (inches)"],
      rows: [
        ["30", "30", "32"],
        ["32", "32", "32"],
        ["34", "34", "32"],
        ["36", "36", "32"],
        ["38", "38", "32"],
      ]
    }
  },
  kids: {
    title: "Kids' Size Guide",
    headers: ["Size", "Age", "Height (cm)", "Chest (cm)"],
    rows: [
      ["2-3Y", "2-3 years", "92-98", "53-55"],
      ["3-4Y", "3-4 years", "98-104", "55-57"],
      ["4-5Y", "4-5 years", "104-110", "57-59"],
      ["5-6Y", "5-6 years", "110-116", "59-61"],
      ["6-7Y", "6-7 years", "116-122", "61-63"],
      ["7-8Y", "7-8 years", "122-128", "63-65"],
      ["8-9Y", "8-9 years", "128-134", "65-67"],
    ]
  }
};

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const productId = params ? parseInt(params.id) : 0;
  const product = products.find((p) => p.id === productId);
  
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      setIsWishlisted(isInWishlist(product.id));
    }
  }, [product, isInWishlist]);

  const handleWishlistToggle = () => {
    if (!product) return;
    
    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast({
        title: "Removed from wishlist",
        description: `${product.name} has been removed from your wishlist.`,
      });
    } else {
      addToWishlist(product);
      toast({
        title: "Added to wishlist",
        description: `${product.name} has been added to your wishlist.`,
      });
    }
    setIsWishlisted(!isWishlisted);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <Link href="/products">
              <Button>Browse Products</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "You must choose a size before adding to cart.",
        variant: "destructive",
      });
      return;
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize);
    }
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} (Size: ${selectedSize}) has been added to your cart.`,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setMousePosition({ x, y });
  };

  const isKidsProduct = product.category === "Kids";
  const sizeGuide = isKidsProduct ? sizeGuideData.kids : sizeGuideData.men;
  const isPantsProduct = product.name.toLowerCase().includes("trouser") || 
                         product.name.toLowerCase().includes("jeans") || 
                         product.name.toLowerCase().includes("pants");

  const relatedProducts = products.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container py-8 px-4 md:px-6">
        <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href={`/products?category=${product.category}`} className="hover:text-primary">{product.category}</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div 
              ref={imageRef}
              className="aspect-[3/4] overflow-hidden rounded-lg bg-muted border relative cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="h-full w-full object-cover transition-transform duration-300"
                style={{
                  transform: isZoomed ? 'scale(2)' : 'scale(1)',
                  transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`
                }}
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-green-600">NEW</Badge>
              </div>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button className="h-10 w-10 rounded-full bg-white/90 flex items-center justify-center shadow-md hover:bg-white transition-colors">
                  <ZoomIn className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <p className="text-sm text-center text-muted-foreground">Hover over image to zoom</p>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex gap-2 mb-3">
                <Badge variant="secondary">{product.category}</Badge>
                {product.subcategory && (
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">{product.subcategory}</Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-3">{product.name}</h1>
              
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-accent">₹{product.price.toLocaleString('en-IN')}</span>
                <span className="text-sm text-muted-foreground">Inclusive of all taxes</span>
              </div>
              
              <p className="text-sm text-green-600 mt-2 font-medium">Free shipping on all orders</p>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
              <h4 className="font-semibold text-primary flex items-center gap-2 mb-2">
                <span className="h-5 w-5 rounded-full bg-primary text-white flex items-center justify-center text-xs">%</span>
                Offers & Discounts
              </h4>
              <p className="text-sm font-medium">Shop More, Save More</p>
              <p className="text-sm text-muted-foreground">Extra ₹200 off on orders above ₹1499. Code: MAYIL200</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Premium quality fabric</li>
                <li>Comfortable fit for all day wear</li>
                <li>Machine washable</li>
                <li>Color may vary slightly due to lighting</li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-medium flex items-center gap-2">
                  <Ruler className="h-4 w-4" /> Select Size
                </h3>
                <Dialog open={showSizeGuide} onOpenChange={setShowSizeGuide}>
                  <DialogTrigger asChild>
                    <button className="text-sm text-primary font-medium hover:underline cursor-pointer">
                      Size Guide
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-xl font-serif">{sizeGuide.title}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b bg-muted/50">
                              {sizeGuide.headers.map((header, idx) => (
                                <th key={idx} className="px-4 py-3 text-left font-semibold">{header}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sizeGuide.rows.map((row, idx) => (
                              <tr key={idx} className="border-b hover:bg-muted/30">
                                {row.map((cell, cellIdx) => (
                                  <td key={cellIdx} className="px-4 py-3">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      
                      {!isKidsProduct && isPantsProduct && sizeGuideData.men.pants && (
                        <div>
                          <h4 className="font-semibold mb-3">Pants Size Guide</h4>
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b bg-muted/50">
                                  {sizeGuideData.men.pants.headers.map((header, idx) => (
                                    <th key={idx} className="px-4 py-3 text-left font-semibold">{header}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {sizeGuideData.men.pants.rows.map((row, idx) => (
                                  <tr key={idx} className="border-b hover:bg-muted/30">
                                    {row.map((cell, cellIdx) => (
                                      <td key={cellIdx} className="px-4 py-3">{cell}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                      
                      <div className="bg-muted/50 p-4 rounded-lg text-sm">
                        <p className="font-medium mb-2">How to Measure:</p>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                          <li>Use a soft measuring tape for accurate measurements</li>
                          <li>Measure around the fullest part for chest and hip</li>
                          <li>For waist, measure around natural waistline</li>
                          <li>If between sizes, we recommend ordering the larger size</li>
                        </ul>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {product.sizes?.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 min-w-[56px] px-4 rounded-md border-2 flex items-center justify-center transition-all font-medium ${
                      selectedSize === size 
                        ? "border-primary bg-primary text-primary-foreground" 
                        : "border-input hover:border-primary bg-background"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {selectedSize && (
                <p className="text-sm text-green-600 font-medium">Size {selectedSize} selected</p>
              )}
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center border rounded-md">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="h-12 w-12 flex items-center justify-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-12 w-12 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              
              <Button size="lg" className="flex-1 h-12 text-lg" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Basket
              </Button>
            </div>

            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleWishlistToggle}
              >
                {isWishlisted ? (
                  <>
                    <HeartOff className="mr-2 h-4 w-4 text-destructive" /> 
                    Remove from Wishlist
                  </>
                ) : (
                  <>
                    <Heart className="mr-2 h-4 w-4" /> 
                    Add to Wishlist
                  </>
                )}
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-primary">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-sm">Free Delivery</p>
                  <p className="text-xs text-muted-foreground">Orders over ₹1999</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-sm">Easy Returns</p>
                  <p className="text-xs text-muted-foreground">7-day returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-serif font-bold text-primary mb-8">Customers Also Viewed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
