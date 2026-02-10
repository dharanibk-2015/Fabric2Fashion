import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Search, Menu, LogOut, Package, ChevronDown, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { useAuth, useCart } from "@/lib/context";
import { useWishlist } from "@/lib/hooks/useWishlist";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/mockData";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const menProducts = products.filter(p => p.category === "Men");
const kidsProducts = products.filter(p => p.category === "Kids");

const menSubCategories = [
  { name: "T-Shirts", items: menProducts.filter(p => p.name.toLowerCase().includes("shirt") || p.name.toLowerCase().includes("t-shirt")) },
  { name: "Track Pants", items: menProducts.filter(p => p.name.toLowerCase().includes("track") || p.name.toLowerCase().includes("pants") || p.name.toLowerCase().includes("trouser")) },
  { name: "Jeans & Formals", items: menProducts.filter(p => p.name.toLowerCase().includes("jeans") || p.name.toLowerCase().includes("formal") || p.name.toLowerCase().includes("blazer")) },
];

const kidsSubCategories = [
  { name: "Night Wear", items: kidsProducts.filter(p => p.name.toLowerCase().includes("night")) },
  { name: "Party Wear", items: kidsProducts.filter(p => p.name.toLowerCase().includes("party") || p.name.toLowerCase().includes("festive") || p.name.toLowerCase().includes("frock")) },
  { name: "Everyday", items: kidsProducts.filter(p => p.name.toLowerCase().includes("t-shirt") || p.name.toLowerCase().includes("socks") || p.name.toLowerCase().includes("dress")) },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [showMenDropdown, setShowMenDropdown] = useState(false);
  const [showKidsDropdown, setShowKidsDropdown] = useState(false);

  console.log('Navbar user:', user);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="mr-2">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Home</Link>
                <div className="space-y-2">
                  <Link href="/products?category=Men" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Men</Link>
                  <div className="pl-4 space-y-1">
                    {menProducts.slice(0, 5).map(product => (
                      <Link key={product.id} href={`/product/${product.id}`} className="text-sm text-muted-foreground block py-1" onClick={() => setIsOpen(false)}>
                        {product.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Link href="/products?category=Kids" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Kids</Link>
                  <div className="pl-4 space-y-1">
                    {kidsProducts.slice(0, 5).map(product => (
                      <Link key={product.id} href={`/product/${product.id}`} className="text-sm text-muted-foreground block py-1" onClick={() => setIsOpen(false)}>
                        {product.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="h-px bg-border my-2" />
                {user ? (
                  <>
                     {user.role === 'admin' && (
                        <Link href="/admin" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
                     )}
                     <button onClick={() => { logout(); setIsOpen(false); }} className="text-lg font-medium text-left text-destructive">Logout</button>
                  </>
                ) : (
                  <Link href="/login" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Login</Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex items-center gap-2">
           <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="font-serif text-2xl md:text-3xl font-bold text-primary tracking-tight">Mayil Garments</span>
           </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 mx-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Home</Link>
          
          <div 
            className="relative"
            onMouseEnter={() => setShowMenDropdown(true)}
            onMouseLeave={() => setShowMenDropdown(false)}
          >
            <Link href="/products?category=Men" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer flex items-center gap-1">
              Men <ChevronDown className={`h-3 w-3 transition-transform ${showMenDropdown ? 'rotate-180' : ''}`} />
            </Link>
            
            {showMenDropdown && (
              <div className="absolute top-full left-0 pt-2 z-50">
                <div className="bg-background border rounded-lg shadow-lg p-6 min-w-[500px] grid grid-cols-3 gap-6">
                  {menSubCategories.map((category) => (
                    <div key={category.name}>
                      <h4 className="font-semibold text-sm text-primary mb-3 uppercase tracking-wide">{category.name}</h4>
                      <div className="space-y-2">
                        {category.items.length > 0 ? (
                          category.items.slice(0, 3).map((product) => (
                            <Link 
                              key={product.id} 
                              href={`/product/${product.id}`}
                              className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                            >
                              {product.name}
                            </Link>
                          ))
                        ) : (
                          <span className="text-sm text-muted-foreground">Coming soon</span>
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="col-span-3 pt-4 border-t mt-2">
                    <Link href="/products?category=Men" className="text-sm font-medium text-primary hover:underline">
                      View All Men's Products →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div 
            className="relative"
            onMouseEnter={() => setShowKidsDropdown(true)}
            onMouseLeave={() => setShowKidsDropdown(false)}
          >
            <Link href="/products?category=Kids" className="text-sm font-medium hover:text-primary transition-colors cursor-pointer flex items-center gap-1">
              Kids <ChevronDown className={`h-3 w-3 transition-transform ${showKidsDropdown ? 'rotate-180' : ''}`} />
            </Link>
            
            {showKidsDropdown && (
              <div className="absolute top-full left-0 pt-2 z-50">
                <div className="bg-background border rounded-lg shadow-lg p-6 min-w-[500px] grid grid-cols-3 gap-6">
                  {kidsSubCategories.map((category) => (
                    <div key={category.name}>
                      <h4 className="font-semibold text-sm text-primary mb-3 uppercase tracking-wide">{category.name}</h4>
                      <div className="space-y-2">
                        {category.items.length > 0 ? (
                          category.items.slice(0, 3).map((product) => (
                            <Link 
                              key={product.id} 
                              href={`/product/${product.id}`}
                              className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                            >
                              {product.name}
                            </Link>
                          ))
                        ) : (
                          <span className="text-sm text-muted-foreground">Coming soon</span>
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="col-span-3 pt-4 border-t mt-2">
                    <Link href="/products?category=Kids" className="text-sm font-medium text-primary hover:underline">
                      View All Kids' Products →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <form onSubmit={handleSearch} className="hidden md:flex relative w-40 lg:w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search for products, brands and more" 
              className="pl-8 h-9 bg-muted/30 border-muted" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
          
          <Link href="/wishlist">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">
                  {wishlist.length}
                </Badge>
              )}
              <span className="sr-only">Wishlist</span>
            </Button>
          </Link>
          
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">
                  {itemCount}
                </Badge>
              )}
              <span className="sr-only">Cart</span>
            </Button>
          </Link>
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-muted-foreground hover:text-primary gap-2">
                  <User className="h-5 w-5" />
                  <span className="text-sm font-medium">{user.name || user.email}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user.name || user.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/profile">
                  <DropdownMenuItem className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" /> My Profile
                  </DropdownMenuItem>
                </Link>
                {user.role === 'admin' && (
                  <Link href="/admin">
                    <DropdownMenuItem className="cursor-pointer">
                      <Package className="mr-2 h-4 w-4" /> Admin Dashboard
                    </DropdownMenuItem>
                  </Link>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button variant="default" size="sm" className="bg-white text-primary hover:bg-white/90 border border-primary font-medium px-6">
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
